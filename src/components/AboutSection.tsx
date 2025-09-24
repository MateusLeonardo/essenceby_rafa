export const AboutSection = () => {
  return (
    <section className="py-20 px-4 accent-gradient">
      <div className="max-w-4xl mx-auto text-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Feito com Amor, Pensado em Você
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Cada produto que criamos carrega nossa paixão por transformar ambientes e encantar vidas. 
              Acreditamos que os pequenos detalhes fazem toda a diferença no seu dia a dia.
            </p>
            
            <p>
              Nossos artesanatos são desenvolvidos com ingredientes cuidadosamente selecionados, 
              sempre pensando no bem-estar e na qualidade que você merece.
            </p>
            
            <div className="pt-8">
              <div className="inline-flex items-center space-x-2 text-primary font-semibold text-xl">
                <span>✨</span>
                <span>Artesanal</span>
                <span>•</span>
                <span>Natural</span>
                <span>•</span>
                <span>Com Amor</span>
                <span>✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};