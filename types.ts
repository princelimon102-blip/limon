
export interface OrderData {
  fullName: string;
  mobileNumber: string;
  email?: string;
  division: string;
  address: string;
  productName: string;
  quantity: number;
  paymentMethod: 'COD' | 'bKash' | 'Nagad';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Division {
  DHAKA = 'ঢাকা',
  CHATTOGRAM = 'চট্টগ্রাম',
  RAJSHAHI = 'রাজশাহী',
  KHULNA = 'খুলনা',
  SYLHET = 'সিলেট',
  BARISHAL = 'বরিশাল',
  RANGPUR = 'রংপুর',
  MYMENSINGH = 'ময়মনসিংহ'
}
