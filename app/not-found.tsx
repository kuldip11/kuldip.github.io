import { ActionLink, PageContainer } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { SYSTEM_PAGE_CONTENT } from '@/constants/ui/system-page.constants';

export default function NotFound() {
  const { code, title, description, homeLabel, projectsLabel } = SYSTEM_PAGE_CONTENT.notFound;

  return (
    <main id="main-content" className="grid min-h-screen place-items-center bg-page text-center text-foreground">
      <PageContainer className="py-16">
        <p className="text-sm font-semibold tracking-[.14em] text-primary">{code}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-foreground-secondary">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ActionLink href={ROUTES.home}>{homeLabel}</ActionLink>
          <ActionLink href={ROUTES.projects} variant="secondary">
            {projectsLabel}
          </ActionLink>
        </div>
      </PageContainer>
    </main>
  );
}
