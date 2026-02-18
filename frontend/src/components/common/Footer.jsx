import React from 'react'

const Footer = () => {
  return (
    <footer>
        <div className='container py-5'>
          <div className='row'>

            <div className='col-md-3'>
              <h3 className='mb-3'>MajannangBeradat</h3>
              <div className='pe-5'>

              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia voluptatem porro nisi. </p>
              </div>
            </div>

            <div className='col-md-3'>
              <h3 className='mb-3'>Our Services</h3>
              <ul>
                  <li>
                      <a href="">Specialty Construction</a>
                  </li>
                  <li>
                      <a href="">Specialty Construction</a>
                  </li>
                  <li>
                      <a href="">Specialty Construction</a>
                  </li>
                  <li>
                      <a href="">Specialty Construction</a>
                  </li>
              </ul>

            </div>

            <div className='col-md-3'>
              <h3 className='mb-3'>Quick Links</h3>
                <ul>
                  <li>
                      <a href="">About Us</a>
                  </li>
                  <li>
                      <a href="">Services</a>
                  </li>
                  <li>
                      <a href="">Projects</a>
                  </li>
                  <li>
                      <a href="">Blogs</a>
                  </li>
                  <li>
                      <a href="">Hubungi Kami</a>
                  </li>
              </ul>
            </div>

            <div className='col-md-3'>
              <h3 className='mb-3'>Hubungi Kami</h3>
              <ul>
                  <li>
                    <a href="">(089234324)</a>
                  </li>
                  <li>
                    <a href="">info@majannang.id</a>
                  </li>
                  <p>
                    Majannang , Parigi, <br />
                    kode pos : 90225 <br />
                  </p>

              </ul>
            </div>
            <hr />
          
            <div className='text-center pt-4'>Copyright © 2025 EzDev Prod . All Rights Deserved .</div>
          </div>
        </div>
      </footer>
  )
}

export default Footer