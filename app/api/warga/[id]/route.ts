import prisma from "@/lib/prisma";
import { encryptAES, decryptAES } from "@/lib/crypto";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const warga = await prisma.warga.findUnique({ where: { id: params.id } });
  if (!warga) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({
    ...warga,
    nik: decryptAES(warga.nik),
    tanggalLahir: decryptAES(warga.tanggalLahir),
  });
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const warga = await prisma.warga.update({
    where: { id: params.id },
    data: {
      ...body,
      nik: encryptAES(body.nik),
      tanggalLahir: encryptAES(body.tanggalLahir),
    },
  });
  return NextResponse.json(warga);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.warga.delete({ where: { id: params.id } });
  return NextResponse.json({ message: "Deleted" });
}
