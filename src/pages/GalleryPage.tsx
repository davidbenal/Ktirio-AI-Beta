/**
 * GalleryPage - Página principal com galeria de projetos
 * Wrapper para ProjectsGallery (ETAPA 7)
 */
export default function GalleryPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#030213]">Meus Projetos</h1>
        <p className="text-[#717182] mt-2">
          Seus projetos de staging virtual com IA
        </p>
      </div>

      {/* TODO: Integrar ProjectsGallery da ETAPA 7 */}
      <div className="text-center py-16 text-[#717182] bg-white rounded-xl border border-[#ECECF0]">
        <p>ProjectsGallery Component (ETAPA 7) será integrado aqui</p>
      </div>
    </div>
  );
}
