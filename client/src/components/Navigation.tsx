import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Footprints, Calendar, Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  const NavLink = ({ href, label, mobile = false }: { href: string; label: string; mobile?: boolean }) => (
    <Link 
      href={href} 
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        location === href ? "text-primary font-semibold" : "text-muted-foreground",
        mobile ? "text-lg py-2" : ""
      )}
      onClick={() => setIsOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-primary">
          <Footprints className="h-8 w-8 text-primary" />
          <span>OrthoCare</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => <NavLink key={link.href} {...link} />)}
          <div className="h-6 w-px bg-border" />
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary">
            Staff Login
          </Link>
          <Link href="/booking">
            <Button className="rounded-full px-6 shadow-md shadow-primary/20 hover:shadow-lg">
              <Calendar className="mr-2 h-4 w-4" />
              Book Appointment
            </Button>
          </Link>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-4 mt-8">
                {links.map(link => <NavLink key={link.href} {...link} mobile />)}
                <div className="my-4 h-px bg-border" />
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  Staff Login
                </Link>
                <Link href="/booking" onClick={() => setIsOpen(false)}>
                  <Button className="w-full">Book Appointment</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
