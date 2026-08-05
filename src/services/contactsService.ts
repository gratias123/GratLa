export interface ContactPerson {
  resourceName: string; // e.g. "people/c123456789"
  etag?: string;
  displayName: string;
  familyName?: string;
  givenName?: string;
  email: string;
  phone?: string;
  photoUrl?: string;
  organization?: string;
  jobTitle?: string;
  address?: string;
}

export async function fetchGoogleContacts(accessToken: string): Promise<ContactPerson[]> {
  const url = new URL('https://people.googleapis.com/v1/people/me/connections');
  url.searchParams.append('personFields', 'names,emailAddresses,phoneNumbers,photos,organizations,addresses');
  url.searchParams.append('pageSize', '100');

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `Google Contacts API failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.connections || data.connections.length === 0) {
    return [];
  }

  return data.connections.map((person: any) => {
    const nameObj = person.names && person.names[0];
    const emailObj = person.emailAddresses && person.emailAddresses[0];
    const phoneObj = person.phoneNumbers && person.phoneNumbers[0];
    const photoObj = person.photos && person.photos[0];
    const orgObj = person.organizations && person.organizations[0];
    const addrObj = person.addresses && person.addresses[0];

    return {
      resourceName: person.resourceName,
      etag: person.etag,
      displayName: nameObj ? nameObj.displayName : (emailObj ? emailObj.value : 'Sans Nom'),
      givenName: nameObj ? nameObj.givenName : '',
      familyName: nameObj ? nameObj.familyName : '',
      email: emailObj ? emailObj.value : '',
      phone: phoneObj ? phoneObj.value : '',
      photoUrl: photoObj ? photoObj.url : '',
      organization: orgObj ? orgObj.name : '',
      jobTitle: orgObj ? orgObj.title : '',
      address: addrObj ? addrObj.formattedValue : ''
    };
  });
}

export async function createGoogleContact(
  accessToken: string,
  contact: {
    givenName: string;
    familyName: string;
    email: string;
    phone?: string;
    organization?: string;
  }
): Promise<ContactPerson> {
  const payload: any = {
    names: [
      {
        givenName: contact.givenName,
        familyName: contact.familyName
      }
    ],
    emailAddresses: [
      {
        value: contact.email,
        type: 'work'
      }
    ]
  };

  if (contact.phone) {
    payload.phoneNumbers = [{ value: contact.phone, type: 'mobile' }];
  }

  if (contact.organization) {
    payload.organizations = [{ name: contact.organization }];
  }

  const response = await fetch('https://people.googleapis.com/v1/people:createContact', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Échec de la création du contact');
  }

  const person = await response.json();
  const nameObj = person.names && person.names[0];
  const emailObj = person.emailAddresses && person.emailAddresses[0];
  const phoneObj = person.phoneNumbers && person.phoneNumbers[0];
  const photoObj = person.photos && person.photos[0];
  const orgObj = person.organizations && person.organizations[0];

  return {
    resourceName: person.resourceName,
    etag: person.etag,
    displayName: nameObj ? nameObj.displayName : contact.givenName,
    givenName: contact.givenName,
    familyName: contact.familyName,
    email: emailObj ? emailObj.value : contact.email,
    phone: phoneObj ? phoneObj.value : contact.phone || '',
    photoUrl: photoObj ? photoObj.url : '',
    organization: orgObj ? orgObj.name : contact.organization || ''
  };
}

export async function deleteGoogleContact(accessToken: string, resourceName: string): Promise<boolean> {
  const url = `https://people.googleapis.com/v1/${resourceName}:deleteContact`;

  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Échec de la suppression du contact.');
  }

  return true;
}
