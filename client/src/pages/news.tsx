import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, Clock, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { NewsArticle } from "@shared/schema";

export default function News() {
  const { data: articles, isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const categories = [
    { name: "All", color: "bg-primary text-primary-foreground" },
    { name: "Safety Tips", color: "bg-chart-2 text-white" },
    { name: "Alerts", color: "bg-destructive text-destructive-foreground" },
    { name: "Resources", color: "bg-chart-4 text-white" },
  ];

  return (
    <div className="min-h-screen pb-20 pt-4">
      <div className="container max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Women's News
          </h2>
          <p className="text-muted-foreground">
            Latest safety updates and tips
          </p>
        </motion.div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map((category) => (
            <Badge
              key={category.name}
              className={`${category.color} cursor-pointer whitespace-nowrap hover-elevate`}
              data-testid={`badge-${category.name.toLowerCase().replace(/\s/g, '-')}`}
            >
              {category.name}
            </Badge>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 bg-muted rounded-md flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-full" />
                      <div className="h-3 bg-muted rounded w-2/3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : articles && articles.length > 0 ? (
          <div className="space-y-4">
            {articles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover-elevate cursor-pointer" data-testid={`article-${index}`}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {article.imageUrl && (
                        <div className="w-24 h-24 bg-muted rounded-md flex-shrink-0 overflow-hidden">
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-foreground line-clamp-2 text-sm">
                            {article.title}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {article.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            {article.category}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {new Date(article.publishedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="bg-muted/30">
            <CardContent className="flex flex-col items-center justify-center p-12 text-center">
              <Newspaper className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="font-semibold text-foreground mb-2">No Articles Yet</h3>
              <p className="text-sm text-muted-foreground">
                Check back soon for the latest safety news and tips
              </p>
            </CardContent>
          </Card>
        )}

        <Card className="mt-6 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm text-foreground">Stay Informed</p>
                <p className="text-xs text-muted-foreground">
                  Get notified about important safety updates
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
