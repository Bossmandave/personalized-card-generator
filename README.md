# 🎨 Personalised Card Generator

A modern, responsive web app that lets users **create personalized thank-you cards** using images from the **Unsplash API**.  
Users can search or pick random photos, overlay their name and message, choose font styles and colors, and **download the card as a high-quality image**.

Built with **React (Vite)**, **Tailwind CSS**, **Axios**, and **html2canvas**.

---

## 🚀 Features

✅ **Image Selection** – Fetches 4 random images from the Unsplash API or allows searching with pagination.  
✅ **Personalization** – Users can enter their name, select a font, and choose a text color.  
✅ **Live Preview** – Real-time rendering of the personalized “Thank You” card.  
✅ **Downloadable Image** – Converts the preview into a downloadable PNG using `html2canvas`.  
✅ **Responsive Design** – The card maintains a 4:5 aspect ratio and scales across all screen sizes.  
✅ **Mobile Compatible** – Supports both Android Chrome and iOS Safari (with fallbacks).  
✅ **Modern UI** – Built with TailwindCSS for a clean, elegant look.  

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend Framework | [React (Vite)](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| API Client | [Axios](https://axios-http.com/) |
| Image Capture | [html2canvas](https://html2canvas.hertzen.com/) |
| Image Source | [Unsplash API](https://unsplash.com/developers) |

---

## 📸 Example Workflow

1. The app loads 4 random Unsplash images.  
2. The user selects one and enters their name.  
3. The app overlays:
   - “Thank You” text at the top  
   - The entered name at the bottom  
4. The user can customize:
   - Font type  
   - Text color  
5. Clicking “Download Card” exports the preview to a `.png` image.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Bossmandave/personalized-card-generator.git
cd thankyoucard