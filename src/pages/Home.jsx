import React from 'react'
import Button from '../components/Button'
import CardList from '../components/CardList'

const Home = () => {
    return (
        <>
            <section className='h-screen bg-cover bg-center flex items-center justify-between text-white' style={{ backgroundImage: 'url(https://i.postimg.cc/PrK58XWd/ski.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className='container mx-auto p-4'>
                    <h2 className='text-5xl font-bold mb-4 text-blue-950'>Welcome to Extreme sports tourism</h2>
                    <p className='text-black mb-6 text-lg font-semibold'>Extreme sports tourism.</p>
                    {/* <Button nameButton="Explore Cards" /> */}
                </div>
            </section>

            <section className='bg-white py-12'>
                <div className='container mx-auto px-4 text-center'>
                    <h1 className='text-3xl font-bold text-purple-950 text-center mb-6'>
                        7 กีฬาเอ็กซ์ตรีมรอบกรุงเทพ ที่จะทำให้อะดินารีนพลุ่งพล่าน
                    </h1>
                    <p className='text-gray-700 text-center mb-8'>
                        เบื่อใช่ไหมล่ะกับการเที่ยวแบบเดิม ๆ วันหยุดทั้งที ก็อยากไปเที่ยวที่สนุกแบบมันส์สุดเหวี่ยง แต่จะหาที่สถานที่ที่กระตุ้นให้อะดินารีนพลุ่งพลานนั้นไม่ใช่เรื่องง่ายกันเลย แต่อย่าพึ่งหมดหวังกันไปนะทุกคนน... เพราะวันนี้ เราจะมาแนะนำสถานที่สุดมันส์กับ 7 กีฬาเอ็กซ์ตรีมในกรุงเทพ ฉีกกฏ หนีออกจากความจำเจสถานที่ Hangout เดิม ๆ เปลี่ยนบรรยากาศการเจอเพื่อน เจอแฟนกับสถานที่เที่ยวที่เต็มไปด้วยกิจกรรมมากมาย ไปดูกันเลยว่ามีที่ไหนบ้าง!!!
                    </p>
                    <Button nameButton="Browse Extreme" />
                </div>
            </section>

            <main className='container mx-auto my-8 p-4'>
                <h2 className='text-2xl font-semibold mb-4'>Gallery Extreme</h2>
                <p className='text-gray-700 mb-4'>สถานที่ท่องเที่ยว</p>
                <hr className='text-purple-200' />
                <CardList />
                <div className='flex justify-end mt-4'>
                    <Button nameButton="Load More" />
                </div>
            </main>

            <section className='bg-gradient-to-r from-blue-900 to-purple-950 text-white text-center my-8'>
                <div className='container mx-auto py-40'>
                    <h2 className='text-purple-50 mb-4 text-3xl font-bold'>About TH</h2>
                    <p className='text-gray-200 text-lg'>เสริมสร้างความแข็งแกร่งของร่างกาย: กีฬาเหล่านี้ต้องใช้พละกำลัง ความคล่องแคล่ว และความทนทานอย่างมาก เช่น การปีนหน้าผาช่วยให้กล้ามเนื้อแขนและแกนกลางลำตัวแข็งแรง หรือการเล่นสเกตบอร์ดที่ต้องใช้การทรงตัวและกล้ามเนื้อขาเป็นหลัก.</p>
                    {/* <p className='text-gray-200 text-lg'>Join us in exploring the world of card designs and discover the artistry behind each creation.</p> */}
                    <br />
                    {/* <Button nameButton="About More" /> */}
                </div>
            </section>
        </>
    )
}

export default Home