import React, { useState } from 'react';
import { User, Kelas, Aktivitas } from '../types';
import { Shield, Sparkles, MessageCircle, AlertCircle, RefreshCw, Calendar } from 'lucide-react';

interface StudentDashboardProps {
  user: User;
  classes: Kelas[];
  activities: Aktivitas[];
}

export default function StudentDashboard({
  user,
  classes,
  activities
}: StudentDashboardProps) {
  const [profilePicMsg, setProfilePicMsg] = useState<string>('');
  const [generatedQR, setGeneratedQR] = useState<string>('');
  const [generating, setGenerating] = useState<boolean>(false);

  // Find classes where this student is enrolled. 
  // For the high-fidelity demo we map the student to "Aplikasi Basis Data Dasar INF-4P"
  const activeActivity = activities.find((a) => a.status === true);
  
  // Extract Kode Kelas of active event
  let activeClassId = '';
  if (activeActivity) {
    const parts = activeActivity.idAktivitas.split('-');
    if (parts.length >= 6) {
      activeClassId = parts.slice(2).join('-');
    }
  }

  const enrolledActiveClass = classes.find(
    (c) => c.kodeKelas === activeClassId
  );

  const handleEditProfilePic = () => {
    setProfilePicMsg('✔️ Modul unggah file foto mahasiswa terbuka. (Pilih file JPG/PNG)');
    setTimeout(() => setProfilePicMsg(''), 4000);
  };

  const handleGenerateQR = () => {
    if (!enrolledActiveClass) return;

    setGenerating(true);
    setTimeout(() => {
      // Format identical to PHP: ID_User-Kode_Matkul-RandomUnique (e.g., 24421785-42-301-12948102)
      const randomSeed = Math.floor(10000000 + Math.random() * 90000000);
      const qrString = `${user.id}-${enrolledActiveClass.kodeMatkul}-${randomSeed}`;
      setGeneratedQR(qrString);
      setGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      
      {/* Mini notification label header */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 rounded-lg px-3 py-1.5 w-fit">
        <Calendar size={13} />
        <span>Minggu, 2 Mei 2026 - 12:45:00</span>
      </div>

      {profilePicMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs py-3 px-4 rounded-xl">
          {profilePicMsg}
        </div>
      )}

      {/* Grid Layout: Profile left, Classes right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile Card Left (col-span-5) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-100 custom-shadow flex flex-col items-center">
          
          {/* Avatar frame */}
          <div className="text-center space-y-3 mb-6 relative w-full">
            <div className="w-24 h-24 rounded-full bg-purple-100 text-brand-primary border-4 border-brand-light flex items-center justify-center text-3xl font-extrabold mx-auto shadow-md">
              {user.nama.charAt(0)}
            </div>
            <button
              onClick={handleEditProfilePic}
              className="text-xs font-semibold text-brand-primary hover:underline block mx-auto cursor-pointer"
            >
              Edit Foto
            </button>
          </div>

          {/* Biographical key values table matches mockup */}
          <div className="w-full text-xs font-medium text-slate-700 divide-y divide-slate-100">
            <div className="flex justify-between py-3.5">
              <span className="font-bold text-slate-500">Nama Mahasiswa</span>
              <span className="text-slate-800 font-bold">{user.nama}</span>
            </div>
            <div className="flex justify-between py-3.5">
              <span className="font-bold text-slate-500">Fakultas</span>
              <span className="text-slate-800">{user.fakultas || 'Teknologi Informasi'}</span>
            </div>
            <div className="flex justify-between py-3.5">
              <span className="font-bold text-slate-500">Program Studi</span>
              <span className="text-slate-800">{user.programStudi || 'Informatika'}</span>
            </div>
            <div className="flex justify-between py-3.5">
              <span className="font-bold text-slate-500">NPM (ID User)</span>
              <span className="text-slate-800 font-mono font-bold">{user.id}</span>
            </div>
          </div>

        </div>

        {/* Classes Card Right (col-span-7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 custom-shadow">
          <h3 className="text-base font-extrabold text-slate-800 mb-6 flex items-center gap-2">
            <Shield size={18} className="text-brand-primary" />
            <span>Sesi Kelas Berjalan Hari Ini</span>
          </h3>

          {enrolledActiveClass ? (
            <div className="space-y-6">
              
              {/* Target active course info banner */}
              <div className="bg-purple-50/60 border border-purple-100 rounded-2xl p-5 relative">
                <span className="absolute right-4 top-4 flex w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest block mb-1">Membuka Absensi</span>
                
                <h4 className="text-base font-extrabold text-slate-800 leading-tight">
                  {enrolledActiveClass.namaMatkul}
                </h4>
                <p className="text-xs font-mono font-bold text-slate-500 mt-1">
                  KODE: {enrolledActiveClass.kodeKelas} (Kelas {enrolledActiveClass.namaKelas})
                </p>
                
                <p className="text-[11px] text-slate-400 mt-2">Dukungan Jam Kehadiran: 07:30 - 09:10</p>

                {/* Generate Button triggers qr creation codes matches mockup color blue */}
                <button
                  onClick={handleGenerateQR}
                  disabled={generating}
                  className="mt-5 py-2 px-5 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer transition-all active:scale-[0.98]"
                >
                  {generating ? (
                    <RefreshCw size={13} className="animate-spin" />
                  ) : (
                    <Sparkles size={13} />
                  )}
                  <span>{generating ? 'Membuat Sandi...' : 'Generate QR'}</span>
                </button>
              </div>

              {/* Renders dynamic visual barcode widget */}
              {generatedQR && (
                <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50 flex flex-col items-center text-center space-y-4 animate-fadeIn">
                  
                  {/* Container carrying absolute black qr image using standard qr API matches JSX instructions */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200/60 shadow-md">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(generatedQR)}`}
                      alt="Student Checkin QR Code"
                      className="w-44 h-44 filter contrast-125 select-none"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-slate-700">Kode QR Mahasiswa Aktif</p>
                    <p className="text-[10px] font-mono text-slate-400 max-w-xs break-all selection:bg-brand-light">
                      String: {generatedQR}
                    </p>
                    <p className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full mt-3 w-fit mx-auto border border-emerald-100/50">
                      ✔️ Hubungkan & Arahkan QR ini pada Pemindai Laptop/HP Dosen!
                    </p>
                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <span className="text-3xl mb-1 block">📭</span>
              <p className="text-xs text-slate-400 font-semibold p-4">Tidak ada sesi absensi mata kuliah aktif dari fakultas saat ini.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
