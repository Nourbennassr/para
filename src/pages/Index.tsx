import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Heart, Shield, Truck } from "lucide-react";
import heroImage from "@/assets/hero-pharmacy.jpg";

export default function Index() {
  const { data: featuredProducts, isLoading } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_featured", true)
        .limit(6);
      
      if (error) throw error;
      return data;
    },
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .limit(5);
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent z-10" />
        <img 
          src={heroImage} 
          alt="Parapharmacie" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container relative z-20 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Votre Santé,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Notre Priorité
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Découvrez notre large gamme de produits parapharmaceutiques de qualité,
              soigneusement sélectionnés pour votre bien-être
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/catalogue">
                <Button size="lg" variant="hero">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Découvrir nos produits
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Qualité Garantie</h3>
              <p className="text-sm text-muted-foreground">Produits certifiés</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
                <Truck className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Livraison Rapide</h3>
              <p className="text-sm text-muted-foreground">Partout en Tunisie</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <Heart className="h-7 w-7 text-accent-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Conseils Experts</h3>
              <p className="text-sm text-muted-foreground">À votre écoute</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Prix Compétitifs</h3>
              <p className="text-sm text-muted-foreground">Meilleurs tarifs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold mb-8">Nos Catégories</h2>
            <div className="grid gap-4 md:grid-cols-5">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/catalogue?category=${category.id}`}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-lg bg-muted p-6 transition-all hover:shadow-medium">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {category.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Produits Vedettes</h2>
            <Link to="/catalogue">
              <Button variant="outline">Voir tout</Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  description={product.description}
                  price={Number(product.price)}
                  imageUrl={product.image_url || undefined}
                  stock={product.stock}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Aucun produit vedette pour le moment
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
