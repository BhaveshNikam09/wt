package com.example.bookstore.config;

import com.example.bookstore.model.Book;
import com.example.bookstore.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner loadData(BookRepository bookRepository) {
        return args -> {
            if (bookRepository.count() == 0) {
                bookRepository.saveAll(List.of(
                    new Book("The Guide", "R.K. Narayan", 299.00, "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop", "A classic novel based in Malgudi that follows the transformation of Raju from a tour guide to a spiritual guide."),
                    new Book("Wings of Fire", "A.P.J. Abdul Kalam", 350.00, "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop", "The autobiography of the Visionary Scientist and former President of India, detailing his early life, effort, hardship, and fortitude."),
                    new Book("God of Small Things", "Arundhati Roy", 450.00, "https://images.unsplash.com/photo-1629196914168-3a25d2524d77?q=80&w=600&auto=format&fit=crop", "A story about the childhood experiences of fraternal twins whose lives are destroyed by the 'Love Laws' that lay down who should be loved, and how."),
                    new Book("Malgudi Days", "R.K. Narayan", 250.00, "https://images.unsplash.com/photo-1629992101753-56d196c8aabb?q=80&w=600&auto=format&fit=crop", "A collection of short stories by R.K. Narayan published in 1943. The book includes 32 stories, all set in the fictional town of Malgudi.")
                ));
            }
        };
    }
}
