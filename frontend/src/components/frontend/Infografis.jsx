import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'

const Infografis = () => {
    return (
        <>
            <Header />
            <main>
                <section className='hero-infografis'>
                    <div className='hero d-flex align-items-center'>
                        <div className='container'>
                            <div className='text-left'>
                                <span>Infografis</span>
                                <h1>Desa Majannang</h1>

                            </div>
                        </div>
                    </div>
                </section>

                <section className='section-13 py-5'>
                    <div className='container py-5'>
                        <div className='section-header text-center'>
                            <span>INFOGRAFIS</span>
                            <h2>Data Kependudukan Desa Majannang</h2>
                            <p>Informasi terperinci mengenai komposisi penduduk Desa Majannang</p>
                        </div>

                        {/* Jumlah Penduduk */}
                        <div className='row pt-4 mb-5'>
                            <div className='col-12 mb-4'>
                                <h3 className='text-center mb-4'>Jumlah Penduduk</h3>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                                            <path fillRule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216z" />
                                            <path d="M4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Total Penduduk</h4>
                                    <h2 className='text-primary'>2,392 Jiwa</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Laki-laki</h4>
                                    <h2 className='text-primary'>1,200 Jiwa</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Perempuan</h4>
                                    <h2 className='text-primary'>1,192 Jiwa</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5zm.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1h-4zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1h-2zm-2 3a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1h-4z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Kepala Keluarga</h4>
                                    <h2 className='text-primary'>600 KK</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Penduduk Sementara</h4>
                                    <h2 className='text-primary'>50 Jiwa</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M1 11.5a.5.5 0 0 0 .5.5h11.793l-3.147 3.146a.5.5 0 0 0 .708.708l4-4a.5.5 0 0 0 0-.708l-4-4a.5.5 0 0 0-.708.708L13.293 11H1.5a.5.5 0 0 0-.5.5zm14-7a.5.5 0 0 1-.5.5H2.707l3.147 3.146a.5.5 0 1 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 4H14.5a.5.5 0 0 1 .5.5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Mutasi Penduduk</h4>
                                    <h2 className='text-primary'>10 Jiwa</h2>
                                </div>
                            </div>
                        </div>

                        {/* Jumlah Perkawinan */}
                        <div className='row pt-4 mb-5'>
                            <div className='col-12 mb-4'>
                                <h3 className='text-center mb-4'>Status Perkawinan</h3>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Kawin</h4>
                                    <h2 className='text-primary'>56.6%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                                            <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Belum Kawin</h4>
                                    <h2 className='text-primary'>35.4%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Cerai Mati</h4>
                                    <h2 className='text-primary'>6.2%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Cerai Hidup</h4>
                                    <h2 className='text-primary'>1.3%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2zm2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z" />
                                            <path d="M9 5.5a.5.5 0 0 0-1 0v7a.5.5 0 0 0 1 0v-7zm-2 0a.5.5 0 0 0-1 0v7a.5.5 0 0 0 1 0v-7zm-2 0a.5.5 0 0 0-1 0v7a.5.5 0 0 0 1 0v-7z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Kawin Tercatat</h4>
                                    <h2 className='text-primary'>50%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#FFB703" viewBox="0 0 16 16">
                                            <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2zm2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Kawin Tidak Tercatat</h4>
                                    <h2 className='text-primary'>6.6%</h2>
                                </div>
                            </div>
                        </div>

                        {/* Berdasarkan Agama */}
                        <div className='row pt-4'>
                            <div className='col-12 mb-4'>
                                <h3 className='text-center mb-4'>Berdasarkan Agama</h3>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Islam</h4>
                                    <h2 className='text-primary'>98%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Kristen</h4>
                                    <h2 className='text-primary'>1%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Katolik</h4>
                                    <h2 className='text-primary'>0.5%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Buddha</h4>
                                    <h2 className='text-primary'>0.3%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Hindu</h4>
                                    <h2 className='text-primary'>0.1%</h2>
                                </div>
                            </div>

                            <div className='col-md-4 mb-4'>
                                <div className='card shadow border-0 p-4 text-center'>
                                    <div className='card-icon mb-3'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#71BC78" viewBox="0 0 16 16">
                                            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1h-5z" />
                                        </svg>
                                    </div>
                                    <h4 className='mb-3'>Konghucu</h4>
                                    <h2 className='text-primary'>0.1%</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Infografis