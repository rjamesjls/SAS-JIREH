import { requireAdmin } from '@/lib/admin-auth';
import { PropertyForm } from '@/components/admin/property-form';
import { newPropertyDefaults } from '@/lib/property-defaults';
import { StarterProperties } from '@/components/admin/starter-properties';
export default async function Page(){await requireAdmin();const defaults=newPropertyDefaults(crypto.randomUUID().slice(0,8));return <><p className="eyebrow">VOTRE COLLECTION</p><h1>Nouvel appartement</h1><p className="admin-intro">Personnalisez la fiche préremplie, choisissez sa photo principale pour le catalogue et ajoutez les photos de sa galerie.</p><StarterProperties/><PropertyForm defaults={defaults}/></>;}
