---
description: "Un stockage cloud chiffré de bout en bout, où PayLedger garde une copie de mes documents."
url: "https://proton.me/fr/drive"
status: active
kind: service
platforms: [windows, macos, android, ios, web]
image: proton_drive.svg
sidebar_position: 7
---

# Proton Drive

Proton Drive est le stockage cloud de Proton, l'entreprise de Proton Mail. Sa particularité : les fichiers sont
**chiffrés sur l'appareil avant d'en sortir**, et Proton ne stocke donc que des données qu'il ne peut pas lire. C'est
la raison pour laquelle je l'utilise, et je n'y mets que le genre de documents que je ne confierais jamais en clair à un
cloud ordinaire.

## Ce que j'en fais

Il garde la copie hors de la machine de [PayLedger](/projects/payledger), mon application pour les fiches de paie, les
impôts et l'administratif. PayLedger reste la référence et garde tout en local ; il écrit simplement une copie lisible
de mes documents, rangés par catégorie et par année, et une sauvegarde de ses données, dans un dossier que l'application
Proton Drive synchronise. PayLedger n'a lui-même aucun code réseau : l'envoi est entièrement le travail de Proton, qui
rattrape tout seul son retard si son application était fermée.

Le résultat, ce sont les deux choses qui manquaient : une copie ailleurs que sur un seul disque, et mes documents à
portée de main depuis le téléphone, où que je sois.

## Pourquoi pas un cloud ordinaire

Le même dossier dans un cloud classique mettrait des scans de pièce d'identité et des avis d'imposition en clair sur un
serveur tiers, à un piratage de compte près d'une usurpation d'identité. Un gestionnaire de mots de passe comme
[1Password](/tools/system/productivity/1password) stocke lui aussi des fichiers chiffrés de bout en bout, mais il est
pensé pour quelques pièces jointes, pas pour une archive entière rangée en dossiers. Proton Drive fait les deux : un
vrai chiffrement et une vraie arborescence.

La contrepartie est le revers de ce chiffrement : aucun service tiers, assistant IA compris, ne peut lire ces fichiers
en passant par Proton. Tout ce qui travaille dessus tourne sur ma propre machine.
