import { ProductCard } from "./ProductCard";
import diffuserImage from "@/assets/hero-diffuser.jpg";
import homeSprayImage from "@/assets/home-spray.jpg";
import linenWaterImage from "@/assets/linen-water.jpg";

export const ProductsSection = () => {
  const products = [
    {
      title: "Difusores",
      description: "Aromas naturais que transformam qualquer ambiente em um espaço acolhedor e especial",
      image: diffuserImage,
      icon: "🌬️"
    },
    {
      title: "Água de Lençóis",
      description: "Para roupas de cama macias e perfumadas, garantindo noites mais tranquilas",
      image: linenWaterImage,
      icon: "🫧"
    },
    {
      title: "Home Spray",
      description: "Perfume instantâneo para todos os cantos da sua casa, criando memórias olfativas",
      image: homeSprayImage,
      icon: "🤍"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nossos Produtos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cada produto é cuidadosamente feito à mão com ingredientes selecionados e muito carinho
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="hover-lift">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};