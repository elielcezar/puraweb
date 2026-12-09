export function scrollToSection(sectionId: string, offset: number) {
    if (typeof window !== 'undefined') {

        const target = document.querySelector(sectionId);

        if (target) {
            window.scroll({
                top: (target as HTMLElement).offsetTop - offset,
                behavior: "smooth"
            });
        }else{
            console.error(`Section with ID ${sectionId} not found`);
        }       
        
    }
}


