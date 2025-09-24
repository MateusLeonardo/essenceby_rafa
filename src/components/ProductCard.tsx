import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const ProductCard = ({ title, description, image, icon }: ProductCardProps) => {
  return (
    <Card className="craft-card rounded-2xl overflow-hidden group cursor-pointer">
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <CardContent className="p-6 text-center">
        <div className="text-2xl mb-2">{icon}</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};