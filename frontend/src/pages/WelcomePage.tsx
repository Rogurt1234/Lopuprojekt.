import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../api/endpoints';
import { useI18n } from '../i18n/I18nProvider';

/**
 * What a signed-out visitor sees on every data page: every read needs a session, so instead of a page of failed
 * panels there is the product's own short introduction (`GET /public/intro`) and the way in. If the introduction
 * cannot load, the lead and the buttons still stand on their own.
 */
export default function WelcomePage() {
  const { t, lang } = useI18n();
  const intro = useQuery({
    queryKey: ['public-intro', lang],
    queryFn: () => api.intro(lang),
    staleTime: 60 * 60_000,
    retry: 1,
  });
  return (
    <div className="mx-auto max-w-2xl py-12 md:py-20">
      <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{intro.data?.productName ?? t.appName}</h1>
      <p className="mt-4 text-lg text-muted">{t.welcome.lead}</p>
      {intro.data && (
        <section aria-labelledby="welcome-features" className="mt-10">
          <h2 id="welcome-features" className="sr-only">
            {t.welcome.features}
          </h2>
          <ol className="divide-y divide-rule border-y border-ink">
            {intro.data.features.map((feature, index) => (
              <li key={feature} className="flex items-baseline gap-4 py-4 text-lg">
                <span aria-hidden="true" className="w-6 shrink-0 font-serif text-2xl tabular-nums text-muted">
                  {index + 1}
                </span>
                {feature}
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/registreeru" className="button">
          {t.auth.registerTitle}
        </Link>
        <Link to="/login" className="button-quiet h-11">
          {t.auth.loginTitle}
        </Link>
      </div>
    </div>
  );
}
