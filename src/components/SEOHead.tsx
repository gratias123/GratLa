import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';

interface SEOHeadProps {
  customTitle?: string;
  customDescription?: string;
  customImage?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  customTitle,
  customDescription,
  customImage,
}) => {
  const { activeTab, selectedCategory, searchQuery } = useStore();

  let title = "NEXUS Tech — Équipements Informatiques & Licences Logiciels Officielles";
  let description = "Plateforme e-commerce haute performance de matériel informatique, périphériques gaming et licences de logiciels professionnels. Paiement sécurisé par Stripe, Wave et PayPal.";
  let keywords = "licences logiciels, e-commerce informatique, matériel informatique, Windows, Office, MacOS, Wave Mobile Money, Stripe, PayPal, GratLab";
  let ogType = "website";
  let ogImage = customImage || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80";

  if (customTitle) {
    title = `${customTitle} | NEXUS Tech`;
  } else if (searchQuery) {
    title = `Recherche: "${searchQuery}" — NEXUS Tech Boutique`;
    description = `Résultats de recherche pour ${searchQuery} sur NEXUS Tech. Découvrez notre sélection de logiciels et matériels informatiques.`;
  } else if (selectedCategory !== 'All') {
    title = `Catégorie ${selectedCategory} — NEXUS Tech`;
    description = `Explorez tous nos produits de la catégorie ${selectedCategory} avec livraison garantie et support technique 24/7.`;
  } else {
    switch (activeTab) {
      case 'orders':
        title = "Mes Commandes & Historique d'Achats — NEXUS Tech";
        description = "Consultez l'historique de vos commandes, téléchargez vos factures et récupérez vos clés de licence officielles.";
        break;
      case 'admin':
        title = "Console d'Administration & Gestion d'Inventaire — NEXUS Tech Central";
        description = "Espace d'administration réservé pour le suivi des stocks, la gestion des utilisateurs et le contrôle des commandes.";
        break;
      case 'analytics':
        title = "Tableau de Bord Analytique & Performances Financières — NEXUS Tech";
        description = "Analytique en temps réel du chiffre d'affaires, panier moyen et heatmap des ventes quotidiennes.";
        break;
      default:
        break;
    }
  }

  if (customDescription) {
    description = customDescription;
  }

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="NEXUS Tech / GratLab" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />

      {/* OpenGraph Tags (Facebook, LinkedIn, WhatsApp) */}
      <meta property="og:site_name" content="NEXUS Tech" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={typeof window !== 'undefined' ? window.location.href : 'https://gratlab.app'} />

      {/* Twitter Cards Metadata */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (Schema.org JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OnlineStore",
          "name": "NEXUS Tech",
          "description": description,
          "url": typeof window !== 'undefined' ? window.location.href : 'https://gratlab.app',
          "logo": ogImage,
          "currenciesAccepted": "EUR, USD, XOF",
          "paymentAccepted": "Credit Card, Wave Mobile Money, PayPal, Apple Pay, Crypto"
        })}
      </script>
    </Helmet>
  );
};
