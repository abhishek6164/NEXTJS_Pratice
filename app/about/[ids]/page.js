'use client'
import React from 'react'
import { useParams } from 'next/navigation'

const Page = () => {
    const params = useParams();
    const id = params.ids;  // Note: using 'ids' as that's the folder name

    if (!id) {
        return <div className="p-8 text-red-500">Error: ID not found</div>
    }

    return (
        <div className="max-w-4xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-4">About Us - Section {id}</h1>
            <div className=" rounded-lg shadow-md p-6">
                <h2 className="text-xl  mb-4">Dynamic Content for ID: {id}</h2>
                <p className=" mb-3">This is a dynamic about page with ID parameter.</p>
                <p className="">The ID parameter is extracted from the URL: {id}</p>
            </div>
        </div>
    )
}

export default Page
