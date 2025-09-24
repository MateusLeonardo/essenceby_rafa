import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const ContactSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="craft-card rounded-3xl overflow-hidden">
          <CardContent className="p-12 text-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Vamos Conversar?
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Adoraríamos conhecer você! Entre em contato para saber mais sobre nossos produtos 
                ou para fazer seu pedido personalizado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg rounded-full shadow-soft hover:shadow-card transition-all duration-300 hover:scale-105"
                >
                  📱 WhatsApp
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary/10 px-8 py-4 text-lg rounded-full transition-all duration-300"
                >
                  📧 E-mail
                </Button>
              </div>

              <div className="pt-8 text-muted-foreground">
                <p className="text-sm">
                  Respondemos rapidinho! ❤️
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};