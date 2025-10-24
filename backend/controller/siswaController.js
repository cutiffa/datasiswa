import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Ambil semua siswa
export const getSiswa = async (req, res) => {
  try {
    const data = await prisma.dataSiswa.findMany();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Ambil siswa berdasarkan ID
export const getSiswaById = async (req, res) => {
  try {
    const data = await prisma.dataSiswa.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tambah siswa
export const createSiswa = async (req, res) => {
  const { nama, alamat, tanggal_lahir, jurusan } = req.body;
    try {
    
    if (!nama || !alamat || !tanggal_lahir || !jurusan)
      return res.status(400).json({ message: "Semua field wajib diisi!" });

    const data = await prisma.dataSiswa.create({
      data: {
        nama,
        alamat,
        tanggal_lahir: new Date(tanggal_lahir),
        jurusan,
      },
    });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update siswa
export const updateSiswa = async (req, res) => {
  try {
    const { nama, alamat, tanggal_lahir, jurusan } = req.body;
    const data = await prisma.dataSiswa.update({
      where: { id: Number(req.params.id) },
      data: {
        nama,
        alamat,
        tanggal_lahir: new Date(tanggal_lahir),
        jurusan,
      },
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Hapus siswa
export const deleteSiswa = async (req, res) => {
  try {
    const data = await prisma.dataSiswa.delete({
      where: { id: Number(req.params.id) },
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
