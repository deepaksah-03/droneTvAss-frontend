import React, { useState, useRef } from 'react'
import Preview from './Preview'
import axios from "axios"

const AddProperty = () => {

    const [name, setName] = useState('')
    const [type, setType] = useState('')
    const [image, setImage] = useState(null)
    const [price, setPrice] = useState('')
    const [location, setLocation] = useState('')
    const [desc, setDesc] = useState('')

    const [data, setData] = useState(null)

    const fileInputRef = useRef(null)



    const handleSubmit = (e) => {
        e.preventDefault();

        const newData = {
            name,
            type,
            image,
            price,
            location,
            desc,

        }

        setData(newData)

        setName('')
        setType('')
        setPrice('')
        setLocation('')
        setDesc('')
        setImage('')
        if (fileInputRef.current) fileInputRef.current.value = "";

        console.log(data)
    }

    const handleFinalSubmit = async () => {
        // localStorage.setItem('data', JSON.stringify(data));
        // alert("Property saved!");
        if (!data) return;
        try {
            const { name, type, price, location, desc } = data;

            const res = await axios.post("http://localhost:5000/", {
                name, type, price, location, desc
            });

            console.log(res.data);
        } catch (err) {
            console.log(err.message);
        }
        setData(null)
    }

    const handleDelete = () => {
        setData(null)
    }

    return (
        <div className='flex md:flex-row flex-col gap-5 '>
            <div className="left md:w-1/2">
                <h2 className='text-lg font-medium mb-2'>Add Property</h2>

                {/*  creating form for adding property details */}
                <form action="" className='bg-gray-100 flex flex-col p-2 gap-[5px] rounded '
                    onSubmit={handleSubmit}
                >
                    <label htmlFor="name">Property Name :</label>
                    <input type="text" name="name"
                        id=""
                        className='w-full border rounded outline-none px-2 py-1'
                        onChange={(e) => {
                            setName(e.target.value)
                        }}
                        value={name}

                    />

                    <label htmlFor="type">Type :</label>
                    <select name="" id=""
                        className='w-full border rounded outline-none px-2 py-1'
                        onChange={(e) => {
                            setType(e.target.value)
                        }}
                        value={type}
                    >
                        <option value="">Choose Type</option>
                        <option value="plot">Plot</option>
                        <option value="shed">Shed</option>
                        <option value="retailStore">Retail Store</option>
                    </select>

                    <label htmlFor="price">Price in $:</label>
                    <input type="number" name="price" id=""
                        className='w-full border rounded outline-none px-2 py-1'
                        onChange={(e) => {
                            setPrice(e.target.value)
                        }}
                        value={price}

                    />

                    <label htmlFor="location">Location :</label>
                    <input type="text"
                        className='w-full border rounded outline-none px-2 py-1'
                        onChange={(e) => {
                            setLocation(e.target.value)
                        }}
                        value={location}


                    />


                    <label htmlFor="desc">Description :</label>
                    <textarea name="" id=""
                        className='w-full border rounded outline-none px-2 py-1'
                        onChange={(e) => {
                            setDesc(e.target.value)
                        }}
                        value={desc}



                    />


                    <div className='flex items-center gap-5'>
                        <label htmlFor="img">Select image:</label>
                        <input type="file" name="" id=""
                            accept='image/*'
                            className='w-1/3 border rounded outline-none px-2 py-1 cursor-pointer'
                            onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    setImage(e.target.files[0])
                                }
                            }}
                        // value={image}
                        /></div>

                    <button className='bg-blue-800 text-white rounded  cursor-pointer my-5 py-2'>Preview</button>

                </form>

            </div>

            {data && (<Preview data={data} onSubmit={handleFinalSubmit} onDelete={handleDelete} />)}


        </div>
    )
}

export default AddProperty
