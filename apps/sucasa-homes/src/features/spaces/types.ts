export interface Space {
  id: string;
  title: string;
  description?: string;
  pricePerNight: number;
  capacity: number;
  location?: string;
}
