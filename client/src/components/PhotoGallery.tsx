import { useState } from "react";
import { Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const photo1 = "/attached_assets/IMG_0605_1763306832863.JPG";
const photo2 = "/attached_assets/IMG_5300_1763306853747.JPG";
const photo3 = "/attached_assets/IMG_2636_1763307937561.JPG";
const photo4 = "/attached_assets/JQTY7738_1763307945214.JPG";
const photo5 = "/attached_assets/NZXY8154_1763307953885.JPG";
const photo6 = "/attached_assets/OHXU2435_1763307962128.JPG";
const photo7 = "/attached_assets/RYBF1072_1763307976928.JPG";

const photos = [
  { id: 1, src: photo1, caption: "Our playful moments" },
  { id: 2, src: photo2, caption: "Together forever" },
  { id: 3, src: photo3, caption: "Close to you" },
  { id: 4, src: photo4, caption: "Nature walks with you" },
  { id: 5, src: photo5, caption: "Traditional elegance" },
  { id: 6, src: photo6, caption: "Hand in hand" },
  { id: 7, src: photo7, caption: "Every day with you" },
];

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhoto(index);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const goToPrevious = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1);
    }
  };

  const goToNext = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(selectedPhoto === photos.length - 1 ? 0 : selectedPhoto + 1);
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-20 px-6 bg-gradient-to-b from-background to-accent/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-pulse-scale" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-gallery-heading">
            Our Beautiful Memories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every moment with you is a treasure worth remembering
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="relative aspect-square overflow-hidden rounded-md group hover-elevate active-elevate-2 bg-card"
              data-testid={`button-photo-${index}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm font-medium">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={selectedPhoto !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-5xl p-0 bg-black/95 border-0">
          <div className="relative">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              data-testid="button-close-lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {selectedPhoto !== null && (
              <>
                <div className="relative flex items-center justify-center min-h-[60vh] max-h-[85vh]">
                  <img
                    src={photos[selectedPhoto].src}
                    alt={photos[selectedPhoto].caption}
                    className="max-w-full max-h-[85vh] object-contain"
                    data-testid="img-lightbox"
                  />
                </div>

                <div className="absolute top-1/2 left-4 -translate-y-1/2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={goToPrevious}
                    className="bg-white/10 hover:bg-white/20 text-white rounded-full"
                    data-testid="button-previous-photo"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                </div>

                <div className="absolute top-1/2 right-4 -translate-y-1/2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={goToNext}
                    className="bg-white/10 hover:bg-white/20 text-white rounded-full"
                    data-testid="button-next-photo"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center">
                  <p className="text-lg font-medium mb-1">{photos[selectedPhoto].caption}</p>
                  <p className="text-sm text-white/70">{selectedPhoto + 1} / {photos.length}</p>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
