import prisma from "@/lib/prisma";
import { encryptAES, decryptAES } from "@/lib/crypto";
import { NextResponse } from "next/server";

export async function GET() {
  const warga = await prisma.warga.findMany();
    const decrypted = warga.map((w: any) => ({
      ...w,
    nik: decryptAES(w.nik),
    tanggalLahir: decryptAES(w.tanggalLahir),
  }));
  return NextResponse.json(decrypted);
}

export async function POST(req: Request) {
  const body = await req.json();
  const warga = await prisma.warga.create({
    data: {
      ...body,
      nik: encryptAES(body.nik),
      tanggalLahir: encryptAES(body.tanggalLahir),
    },
  });
  return NextResponse.json(warga);
}
