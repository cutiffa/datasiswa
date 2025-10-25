import React from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import useSWR, { useSWRConfig } from 'swr'

//  Fungsi untuk format tanggal jadi dd/mm/yyyy
function formatTanggal(dateString) {
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

const fetcher = async () => {
  const response = await axios.get('http://localhost:8000/siswa', {
    headers: { Accept: 'application/json' },
  })
  return response.data
}

const DaftarSiswa = () => {
  const { mutate } = useSWRConfig()
  const { data, error } = useSWR('http://localhost:8000/siswa', fetcher)

  const deleteSiswa = async (id) => {
    if (window.confirm('Apakah anda yakin menghapus data ini?')) {
      try {
        await axios.delete(`http://localhost:8000/siswa/${id}`)
        mutate('http://localhost:8000/siswa')
      } catch (err) {
        console.error(err)
        alert('Gagal menghapus data')
      }
    }
  }

  if (error) return <h1>Gagal memuat data..</h1>
  if (!data) return <h1>Loading..</h1>

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Daftar Siswa
      </h1>

      <div className="flex justify-end mb-4">
        <Link
          to="/tambah"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          + Tambah Siswa
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white rounded-lg shadow-md">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-2 px-4 text-left">No</th>
              {/* ini yaaaa */}
              <th className="py-2 px-4 text-left">Nama</th>
              <th className="py-2 px-4 text-left">Alamat</th>
              <th className="py-2 px-4 text-left">Tanggal Lahir</th>
              <th className="py-2 px-4 text-left">Jurusan</th>
              <th className="py-2 px-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data &&
              data.map((siswa, index) => (
                <tr
                  key={siswa.id}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="py-2 px-4">{index + 1}</td>
                  {/* ini yaaaa */}
                  <td className="py-2 px-4">{siswa.nama}</td>
                  <td className="py-2 px-4">{siswa.alamat}</td>
                  <td className="py-2 px-4">{formatTanggal(siswa.tanggal_lahir)}</td>
                  <td className="py-2 px-4">{siswa.jurusan}</td>
                  <td className="py-2 px-4 text-center space-x-2">
                    <Link
                      to={`/edit/${siswa.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteSiswa(siswa.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DaftarSiswa
