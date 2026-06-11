import axiosInstance from "@/app/api/axiosInstance"
import { useEffect, useState } from "react"

export const useGet = (endpoint) => {
    const [isLoading, setisLoading] = useState(false)
    const [data, setData] = useState()
    const [error, setError] = useState('')
    const fetchData = async () => {
        setisLoading(true)
        try {
            const response = await axiosInstance.get(endpoint)
            const dataRes = response.data
            console.log('dataRes at useGet', dataRes)
            setData(dataRes)
            setisLoading(false)
        } catch (error) {
            setisLoading(false)
            console.log("error", error)
            setError('some failed')
        }
    }

    useEffect(() => {
        fetchData()
    }, [endpoint])
    return { isLoading, data, error, refetch: fetchData }
}