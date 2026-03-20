
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"



function handleSubmit(event) {
  event.preventDefault()
  const form = event.target
  const name = form.elements.text.value
  const email = form.elements.email.value
  const message = form.elements.textarea.value
  console.log("Name:", name)
  console.log("Email:", email)
  console.log("Message:", message)
  form.reset()
}


export default function ContactCard() {
    return (
      <div className="flex items-center justify-center">
        <Card className="w-full max-w-sm dark">
          <CardHeader className="text-center">
            <CardTitle>Send Message</CardTitle>
            <CardDescription>
              Let's build something great together.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="contact-form" onSubmit={handleSubmit} className="w-full">
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="text">Full Name</Label>
                  <Input
                    id="text"
                    type="text"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="textarea">Message</Label>
                  <Textarea id="textarea" placeholder="Type your message here." required />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" form="contact-form">
              Send Message
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
}