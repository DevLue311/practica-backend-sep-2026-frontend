import { useState } from "react"

function useRequest (){
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState(null)

    async function sendRequest (requestCb){
        try{
            setLoading(true)
            const data = await requestCb()
            if(!data.ok){
                throw new Error(data.message)
            }

            setResponse(data)
            setError(null)

        }

        catch(error){
            setError(error.message)
            setResponse(null)
        }

        finally{
            setLoading(false)
        }

    }

    function reset (){
        setResponse(null)
        setError(null)
    }

    return {loading, response, error, sendRequest, reset}
}

export default useRequest