import PostForm from "@/components/post/post-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


const CreatePostPage = () => {
  return (
    <main>
      <div className="py-10">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
    <CardTitle className="text-3xl font-bold">
      Create Post
    </CardTitle>

          </CardHeader>
          <CardContent>
            <PostForm/>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

export default CreatePostPage