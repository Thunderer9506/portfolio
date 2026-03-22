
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
import { useForm, ValidationError } from '@formspree/react';


export default function ContactCard() {
    const [state, handleSubmit] = useForm("xaqpzkge");
    
    return (
      <div className="flex items-center justify-center">
        <Card className="w-full max-w-sm dark">
          <CardHeader className="text-center">
            <CardTitle>Send Message</CardTitle>
            <CardDescription>
              {state.succeeded ? "Message sent successfully!" : "Let's build something great together."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="contact-form" className="w-full" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="text">Full Name</Label>
                  <Input
                    id="text"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" name="email" placeholder="john@example.com" required />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="textarea">Message</Label>
                  <Textarea id="textarea" name="message" placeholder="Type your message here." required />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" form="contact-form" disabled={state.submitting}>
              Send Message
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
}