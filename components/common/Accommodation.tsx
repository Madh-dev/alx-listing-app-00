import { ACCOMMODATIONDATA } from '@/constants/accomodation';
import Image from 'next/image';
import React, {useState} from 'react'


const Accommodation:React.FC = () => {

    const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
        <ul className='flex gap-4 sm:gap-6 md:-gap-8 overflow-x-auto no-scrollbar px-2 sm:px-4 md:px-6'>
            {ACCOMMODATIONDATA.map((data,index)=>{
                return(
                <li 
                    key={index} 
                    onClick={()=> setActiveIndex(index)}
                    className={`flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-3 md:p-4 rounded-lg cursor-pointer transition min-w-[70px] sm:min-w-[80px] md:min-w-[100px]
                                    ${activeIndex === index ? "border-b-2 border-black text-black font-semibold" : "text-gray-600 hover:text-black"}
                    `}>
                    <Image src={data.logo} alt={data.title} height={40} width={40} 
                    className='object-contain'/>
                    <p className='text-xs sm:text-sm md:text-base  font-medium text-gray-700 text-center'>
                        {data.title}
                    </p>
                </li>
                );
            })}
        </ul>
    </div>
  )
}

export default Accommodation;