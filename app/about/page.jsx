"use client"

import Link from "next/link"
import { ArrowLeft, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
// import { AppHeader } from "@/components/app-header" // Removed AppHeader import

export default function AboutPage() {
  const skills = [
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap",
    "C++",
    "Git",
    "GitHub",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <AppHeader /> */} {/* AppHeader is now rendered via LayoutWrapper in RootLayout */}
      <main className="container mx-auto max-w-4xl px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <div className="space-y-8">
          {/* About App */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">About Us</CardTitle>
              <CardDescription>Your favorite food delivery app</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Apna Food is a modern food delivery application built with Next.js and React. We connect you with your
                favorite restaurants and deliver delicious food right to your doorstep.
              </p>
              <p className="text-gray-600">
                Our mission is to make food ordering simple, fast, and enjoyable for everyone. With a wide variety of
                restaurants and cuisines, we ensure there's something for every taste and craving.
              </p>
            </CardContent>
          </Card>

          {/* Developer Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Meet the Developer</CardTitle>
              <CardDescription>The person behind Apna Food</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Developer Photo */}
                <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg">
                  <img
                    src="/images/akhil-pic.jpg"
                    alt="Akhil Kumar"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold mb-2">Akhil Kumar</h3>
                  <p className="text-orange-600 font-medium mb-3">Frontend & MERN Stack Developer</p>

                  <p className="text-gray-600 mb-4">
                    Passionate MERN Stack Developer with expertise in building responsive web applications. I enjoy
                    creating user-friendly interfaces and solving complex problems with clean, efficient code. Currently
                    enhancing my skills in full-stack development and contributing to open-source projects.
                  </p>

                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Skills & Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    <Button variant="outline" size="sm" asChild>
                      <Link href="https://www.linkedin.com/in/-akhil-kumar/" target="_blank">
                        <Linkedin className="h-4 w-4 mr-2" />
                        LinkedIn
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="mailto:akhilranjanit7800@gmail.com">
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="https://github.com/akhil7800" target="_blank">
                        <Github className="h-4 w-4 mr-2" />
                        GitHub
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card>
            <CardHeader>
              <CardTitle>Technology Stack</CardTitle>
              <CardDescription>Technologies used to build this application</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">⚛️</div>
                  <h4 className="font-medium">React.js</h4>
                  <p className="text-sm text-gray-500">Frontend Library</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">🔺</div>
                  <h4 className="font-medium">Next.js</h4>
                  <p className="text-sm text-gray-500">React Framework</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">🎨</div>
                  <h4 className="font-medium">Tailwind CSS</h4>
                  <p className="text-sm text-gray-500">Styling</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">🧩</div>
                  <h4 className="font-medium">Shadcn/ui</h4>
                  <p className="text-sm text-gray-500">UI Components</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">🟢</div>
                  <h4 className="font-medium">Node.js</h4>
                  <p className="text-sm text-gray-500">Backend Runtime</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">🍃</div>
                  <h4 className="font-medium">MongoDB</h4>
                  <p className="text-sm text-gray-500">Database</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">⚡</div>
                  <h4 className="font-medium">Express.js</h4>
                  <p className="text-sm text-gray-500">Backend Framework</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl mb-2">📱</div>
                  <h4 className="font-medium">Responsive</h4>
                  <p className="text-sm text-gray-500">Mobile First</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Projects & Experience */}
          <Card>
            <CardHeader>
              <CardTitle>Development Experience</CardTitle>
              <CardDescription>What I bring to the table</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3 flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                    Frontend Development
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• Responsive web design with HTML5, CSS3</li>
                    <li>• Modern JavaScript (ES6+) and React.js</li>
                    <li>• UI/UX implementation with Tailwind CSS</li>
                    <li>• Component-based architecture</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    Backend Development
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• RESTful API development with Node.js</li>
                    <li>• Database design with MongoDB & MySQL</li>
                    <li>• Server-side logic with Express.js</li>
                    <li>• Authentication and security implementation</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>Let's connect and build something amazing together!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">For Collaboration</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Interested in working together on a project? Let's discuss your ideas and bring them to life.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="mailto:akhilranjanit7800@gmail.com">
                      <Mail className="h-4 w-4 mr-2" />
                      akhilranjanit7800@gmail.com
                    </Link>
                  </Button>
                </div>
                <div>
                  <h4 className="font-medium mb-2">For App Support</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Questions about Apna Food app or need technical support? Feel free to reach out.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="https://github.com/akhil7800" target="_blank">
                      <Github className="h-4 w-4 mr-2" />
                      View GitHub Profile
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
