import React from 'react'
import AboutImg from '../../assets/images/kantor.jpg'
const About = () => {
  return (
     <section className='section-2 py-5'>
              <div className='container py-5'>
                <div className='row'>
                  <div className='col-md-6'>
                    <img src={AboutImg} className='w-100' />
                  </div>
                  <div className='col-md-6'>
                    <span>Tentang Desa</span>
                    <h2>Desa Sehat , Desa Beradat.</h2>
                    <p className='meta'>Selamat datang di surga tersembunyi kami. Nikmati keindahan alam yang masih lestari dan udara pegunungan yang segar di Desa Majannang,
                      desa yang terletak di wilayah Kecamatan Parigi , Kabupaten Gowa , Provinsi Sulawesi Selatan, Indonesia.
                    </p>
                    <p> Desa ini memiliki letak geografis yang sangat trategis , karena bisa dikatakan
                      bertetangga dengan destinasi-destinasi wisata seperti Tanralili , Lembah Lohe dan
                      Kota Malino dan juga punya beberapa spot lokasi objek wisata seperti : Bukit Kasepekang dan Bukit Sawah (Bacca).</p>
                  </div>
                </div>
              </div>
    </section>
  )
}

export default About