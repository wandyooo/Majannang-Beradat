import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Hero from '../common/Hero'


const ContactUs = () => {
    return (

        <>

            <Header />
            <main>
                <Hero preHeading='Majannang Desa Beradat'
                    heading='Contact Us'
                    text='Desa Sejahtera , Sehat , <br />Beradat & Bermartabat.' />
            </main>
            <section className='section-10 py-5'>
                <div className='container'>
                    <div className='section-header text-center'>
                        <h2>Contact Us</h2>
                        <span></span>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br />
                            Amet ratione quibusdam perferendis alias,
                        </p>
                    </div>

                    <div className='row mt-5'>
                        <div className='col-md-3'>
                            <div className='card shadow border-0'>
                                <div className='card-body p-4'>

                                    <h3>Hubungi Kami</h3>
                                    <div><a href="#">(888-000-00000)</a></div>
                                    <div><a href="#">(222-123-13245)</a></div>

                                    <h3 className='mt-4'>Kirim Pesan</h3>
                                    <div><a href="#">@majannang@gmail.com</a></div>
                                    <div><a href="#">info@majannangberadat@gmail.com</a></div>

                                    <h3 className='mt-4'>Alamat</h3>
                                    <div>Majannang, Parigi ,99203</div>
                                </div>

                            </div>
                        </div>

                        <div className='col-md-9'>
                            <div className='card shadow border-0'>
                                <div className='card-body p-5'>
                                    <form action="">
                                        <div className='row'>
                                            <div className='col-md-6  mb-4'>
                                                <label htmlFor="" className='form-label'>Name</label>
                                                <input type="text" className='form-control form-control-lg' placeholder='Enter Name' />
                                            </div>
                                            <div className='col-md-6  mb-4'>
                                                <label htmlFor="" className='form-label'>Email</label>
                                                <input type="text" className='form-control form-control-lg' placeholder='Enter Email' />
                                            </div>
                                        </div>
                                        <div className='row'>
                                            <div className='col-md-6  mb-4'>
                                                <label htmlFor="" className='form-label'>No Telp</label>
                                                <input type="text" className='form-control form-control-lg' placeholder='Nomor Telpon' />
                                            </div>
                                            <div className='col-md-6  mb-4'>
                                                <label htmlFor="" className='form-label'>Subject</label>
                                                <input type="text" className='form-control form-control-lg' placeholder='Deskripsi' />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="" className='form-label'>Message</label>
                                            <textarea name="" placeholder='Message' rows={5} id="" className='form-control form-control-lg'>
                                            </textarea>
                                        </div>
                                        <button className='btn btn-primary large mt-3' >Kirim</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />

        </>

    )
}

export default ContactUs