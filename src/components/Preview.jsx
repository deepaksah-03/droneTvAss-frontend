import React from 'react'
import { X } from 'lucide-react'


const Preview = ({data, onSubmit, onDelete}) => {

    // function handleSubmitData() {
    //     const data = props.data;
    //     localStorage.setItem("data", JSON.stringify(data))

    // }

    // function handleDelete(){
    //     localStorage.removeItem("data")
    // }


    return (
        <div className="right md:h-[400px] lg:w-[600px] md:w-[400px] w-full p-5 bg-gray-100 rounded ">

            {/* preview section */}
            <div className="top flex  items-center justify-between  ">
                <h3 className='text-lg font-medium text-[#252525]'>View Details</h3>
                <span className='text-[#676363] cursor-pointer'
                onClick={onDelete}
                ><X size={20} /></span>
            </div>
            <div className="middle flex md:flex-row flex-col p-5 gap-8">
                <div className="preImg md:w-1/2">
                    <img src={data.image ? URL.createObjectURL(data.image) : ''} alt="property"
                        className='object-cover rounded '
                    />
                </div>
                <div className="data md:w-1/2 flex flex-col gap-2">
                    <h1 className='text-lg font-medium'>{data.name}</h1>
                    <h3 className='text-[15px] text-[#514c4c]'>Location: <span>{data.location}</span></h3>
                    <h3 className='text-[15px] text-[#514c4c]'>Price: <span className='font-bold text-black'>${data.price}</span></h3>
                    <p className='text-[#1e1c1c] font-[450]'>{data.desc}</p>

                </div>
            </div>
            <div className="buttom flex justify-end ">
                <button className='text-white bg-blue-600 px-4 py-1 font-semibold rounded cursor-pointer'
                    onClick={onSubmit}
                >Submit</button>
            </div>

        </div>
    )
}

export default Preview
