"use client"
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'


const NotFoundPage = () => {
  const router = useRouter()

  return (
    <div className='flex justify-center items-center min-h-[80vh] text-center px-4'>
      <div className='max-w-md'>
        <h1 className='text-6xl font-extrabold mb-4 text-gray-900 dark:text-gray-100'>
          404
        </h1>
        <h2 className='text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200'>
          Page Not Found
        </h2>
        <p className='text-gray-600 dark:text-gray-400 mb-8'>
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <div className='flex gap-4 justify-center'>
       <Button asChild variant={"outline"}>
           <Link 
            href="/" 
            className='px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200'
          >
            Go Home
          </Link>
       </Button>
          <Button 
            onClick={() => router.back()}
            className='px-6 py-3  border hover:text-black border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-white transition-colors duration-200'
          >
            Go Back
          </Button>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage