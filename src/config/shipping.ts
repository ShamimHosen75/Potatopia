/**
 * Delivery charges in minor units. `null` means "To be confirmed by the seller".
 * These are placeholders: no delivery coverage or fee has been approved yet.
 */
export interface DeliveryZone {
  id: string;
  label: string;
  charge: number | null;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'tbc', label: 'Delivery charge to be confirmed by Potatopia', charge: null },
];

export const DEFAULT_ZONE_ID = 'tbc';
