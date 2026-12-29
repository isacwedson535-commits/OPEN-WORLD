# Duo IA

1. Em `index.html`, cole o `firebaseConfig` (Firebase > Configurações do projeto > Seus apps).
2. Envie tudo para o GitHub, mantendo a pasta `api/`.
3. Em vercel.com, importe o repositório.
4. Em Settings > Environment Variables, crie:
   - `GEMINI_API_KEY` (Google AI Studio)
   - `OPENAI_API_KEY` (platform.openai.com, cobrada à parte do ChatGPT Plus)
   - `FIREBASE_API_KEY` (a mesma `apiKey` do firebaseConfig)
   - `ALLOWED_EMAILS` (recomendado: seus e-mails separados por vírgula)
5. Faça o deploy (ou Redeploy).
6. No Firebase > Authentication > Settings > Authorized domains, adicione o domínio da Vercel.
7. Em Sign-in method, ative Google e E-mail/senha.

Nunca coloque as chaves do Gemini ou da OpenAI no GitHub.
