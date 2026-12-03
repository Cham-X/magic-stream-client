import { Clapperboard } from "lucide-react"
import { Link } from "react-router-dom"
import { EmptyState } from "@/components/common/EmptyState"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="py-10">
      <EmptyState
        icon={Clapperboard}
        title="Scene missing"
        description="The page you're looking for doesn't exist or was moved."
        action={
          <Button asChild>
            <Link to="/">Back to browsing</Link>
          </Button>
        }
      />
    </div>
  )
}
