import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const TambahSiswa = () => {
  const [nama, setNama] = useState('')
  const [alamat, setAlamat] = useState('')
  const [tanggal_lahir, setTanggal] = useState('') // sesuaikan dengan backend
  const [jurusan, setJurusan] = useState('')
  const navigate = useNavigate()

  const simpanSiswa = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:8000/siswa', {
        nama,
        alamat,
        tanggal_lahir,
        jurusan,
      })
      navigate('/')
    } catch (error) {
      console.error(error)
      alert('Gagal menyimpan data siswa')
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Tambah Siswa
        </h2>

        <form onSubmit={simpanSiswa} className="space-y-4">
            {/* ini yaaaa */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Masukkan nama siswa"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
            <input
              type="text"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Masukkan alamat siswa"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
            <input
              type="date"
              value={tanggal_lahir}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jurusan</label>
            <input
              type="text"
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Masukkan jurusan siswa"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  )
}

export default TambahSiswa
