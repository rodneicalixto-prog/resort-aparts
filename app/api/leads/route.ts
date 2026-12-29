import { NextResponse } from 'next/server';
export async function POST() {
 return NextResponse.json({ok:false,error:'Captação desabilitada até validação do CRM e do canal oficial.'},{status:503});
}
