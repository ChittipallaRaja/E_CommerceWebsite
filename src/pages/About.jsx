import React from 'react'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import NewsLetterBox from '../components/NewsLetterBox';

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>An e-commerce website must ensure a secure payment system to build customer trust and protect sensitive information. It should support multiple payment options such as UPI, debit/credit cards, and net banking while using SSL encryption to safeguard transactions. Secure and reliable payment processing not only prevents fraud but also increases customer confidence and encourages repeat purchases.</p>
          <p>Important aspect of an e-commerce website is a user-friendly interface that provides smooth navigation and easy access to products. Customers should be able to search, filter, and compare items quickly without confusion. A clean design with clear product descriptions and simple checkout processes improves user experience and ultimately boosts sales and customer satisfaction.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission at Forever is to empower customers with choice and convenience</p>
        </div>
      </div>
      
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}></Title>
      </div>

      <div className='flex flex-col md:flex-row text-sm md-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance :</b>
          <p className='text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Conveniene :</b>
          <p className='text-gray-600'>With our user-friendly interface and hassle-free ordering process , shopping has never been easier.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service :</b>
          <p className='text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      
    <NewsLetterBox/>
    </div>
  )
}

export default About