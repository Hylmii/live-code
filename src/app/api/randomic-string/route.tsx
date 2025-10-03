import { NextResponse } from 'next/server';
import axios from 'axios';



export async function GET() {
  
  try {
    const response = await axios.get(
      'https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain'
      
    );
    
    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error fetching random string:', error);
    return NextResponse.json(
      { error: 'Failed to fetch random string' },
      { status: 500 }
    );

  }
}