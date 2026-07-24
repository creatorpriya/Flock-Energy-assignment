# REFLECTION.md

# Reflection

## 1. What assumptions did you make?

During development, I assumed that the internal JSON endpoints used by the Urja Meter Ops frontend were stable and could be safely used as the primary data source instead of scraping HTML pages. I also assumed that cookie-based session authentication would remain consistent throughout a user's session and that meter IDs were unique. Since the assignment specified treating the portal as read-only, I focused only on retrieving data without modifying any records.

---

## 2. Which part was the most difficult, and how did you get unstuck?

The most challenging part was understanding how the legacy portal actually loaded its data. Initially, it appeared that all information was rendered through HTML pages. After carefully inspecting the browser's Network tab using Chrome DevTools, I discovered that the application was built with SvelteKit and fetched most business data through internal JSON endpoints such as:

- `/portal/meters/search`
- `/meters/{id}/__data.json`
- `/portal/meters/{id}/energy`
- `/portal/meters/{id}/geo`

Once these endpoints were identified, the implementation became significantly cleaner and more reliable than HTML scraping.

---

## 3. If you had another day, what would you improve?

With additional time, I would focus on improving production readiness by implementing:

- Redis caching for frequently accessed data
- Automatic retry with exponential backoff
- Session pooling for concurrent requests
- Input validation using a schema validation library
- Unit and integration tests
- Docker support
- CI/CD pipeline
- Structured logging (Pino or Winston)
- Full network hierarchy reconstruction
- Advanced filtering and search capabilities
- Monitoring and health check endpoints

These improvements would make the service more scalable, maintainable, and resilient.

---

## 4. What mistake did you make while solving this?

One mistake I made was initially attempting to work with the rendered HTML pages before fully investigating the network requests. After spending time exploring the application's requests in DevTools, I realized that the frontend already consumed well-structured internal JSON APIs. Switching to those endpoints simplified the implementation, reduced parsing complexity, and resulted in a more maintainable solution.

---

## 5. If you were reviewing your own submission, what would you criticise?

If I were reviewing my own submission, I would identify the following areas for improvement:

- Lack of automated unit and integration tests
- No caching strategy for repeated requests
- Limited resilience against temporary portal failures
- No request rate limiting
- No persistent logging or monitoring
- No Docker configuration for easier deployment
- Network hierarchy endpoint was not fully reconstructed

Although the API fulfills the core assignment requirements and provides clean, documented access to the legacy portal, these enhancements would improve its readiness for production environments.

---

# Overall Reflection

This assignment was an excellent exercise in reverse engineering an unfamiliar web application. It required understanding how authentication, session management, and frontend data loading worked before writing any code. Rather than relying on HTML scraping, I identified and consumed the portal's internal JSON endpoints, resulting in a cleaner and more maintainable API wrapper. The experience reinforced the importance of carefully inspecting network traffic before deciding on an implementation approach and highlighted the value of good documentation, modular architecture, and thoughtful engineering decisions.