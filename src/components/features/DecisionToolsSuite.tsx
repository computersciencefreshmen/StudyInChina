'use client'

import Link from 'next/link'
import { useId, useMemo, useState } from 'react'

import { Badge, Card, LinkButton } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { getToolsCopy } from '@/i18n/tools'
import {
  evaluateAgencyTypeHelper,
  evaluateEligibilitySelfCheck,
  getCscaSubjectMapping,
  getHskDualThreshold,
  type AgencyCountryOrRegion,
  type AgencyDegreeLevel,
  type AgencyTrackChoice,
  type CscaMajorCluster,
  type EligibilityCitizenship,
  type EligibilityFundingTrack,
  type EligibilityHighestDegree,
  type EligibilityLanguageProficiency,
  type EligibilityTargetDegree,
  type HskDegreeLevel,
  type HskMajorCluster,
  type HskTeachingLanguage,
  type UniversityAgencyIndexItem,
} from '@/lib/tools/decision-helpers'
import styles from './DecisionToolsSuite.module.css'

export interface DecisionToolsSuiteProps {
  locale: LaunchLocale
  universities: readonly UniversityAgencyIndexItem[]
}

export function DecisionToolsSuite({ locale, universities }: DecisionToolsSuiteProps) {
  const id = useId()
  const copy = getToolsCopy(locale)

  // Tool 1: 5-Question Eligibility Self-Checker
  const [citizenship, setCitizenship] = useState<EligibilityCitizenship>('foreign_passport')
  const [highestDegree, setHighestDegree] = useState<EligibilityHighestDegree>('bachelor')
  const [targetDegree, setTargetDegree] = useState<EligibilityTargetDegree>('master')
  const [languageProficiency, setLanguageProficiency] =
    useState<EligibilityLanguageProficiency>('english_certified')
  const [fundingTrack, setFundingTrack] = useState<EligibilityFundingTrack>('csc_full')

  const eligibilityResult = useMemo(
    () =>
      evaluateEligibilitySelfCheck({
        citizenship,
        highestDegree,
        targetDegree,
        languageProficiency,
        fundingTrack,
      }),
    [citizenship, highestDegree, targetDegree, languageProficiency, fundingTrack],
  )

  const matchHref = useMemo(() => {
    const params = new URLSearchParams()
    params.set('degree', eligibilityResult.matchHrefQuery.degree)
    params.set('language', eligibilityResult.matchHrefQuery.language)
    if (eligibilityResult.matchHrefQuery.budget) {
      params.set('budget', eligibilityResult.matchHrefQuery.budget)
    }
    return `/${locale}/match?${params.toString()}`
  }, [locale, eligibilityResult.matchHrefQuery])

  // Tool 2: Agency Type A vs Type B & Agency Number Helper
  const [trackChoice, setTrackChoice] = useState<AgencyTrackChoice>('unsure')
  const [agencyDegreeLevel, setAgencyDegreeLevel] = useState<AgencyDegreeLevel>('master')
  const [countryOrRegion, setCountryOrRegion] = useState<AgencyCountryOrRegion>('pakistan')
  const [universityQuery, setUniversityQuery] = useState('')

  const agencyResult = useMemo(
    () =>
      evaluateAgencyTypeHelper(
        {
          trackChoice,
          degreeLevel: agencyDegreeLevel,
          countryOrRegion,
          universityQuery,
        },
        universities,
      ),
    [trackChoice, agencyDegreeLevel, countryOrRegion, universityQuery, universities],
  )

  // Tool 3: CSCA Subject Mapping
  const [cscaCluster, setCscaCluster] = useState<CscaMajorCluster>('stem_engineering_cs')
  const [cscaLanguage, setCscaLanguage] = useState<'English' | 'Chinese'>('English')
  const [cscaFunding, setCscaFunding] = useState<'csc_undergrad' | 'self_funded_undergrad'>('csc_undergrad')

  const cscaResult = useMemo(
    () =>
      getCscaSubjectMapping({
        majorCluster: cscaCluster,
        teachingLanguage: cscaLanguage,
        fundingTrack: cscaFunding,
      }),
    [cscaCluster, cscaLanguage, cscaFunding],
  )

  // Tool 4: HSK Dual Threshold Lookup
  const [hskDegree, setHskDegree] = useState<HskDegreeLevel>('bachelor')
  const [hskLanguage, setHskLanguage] = useState<HskTeachingLanguage>('English')
  const [hskCluster, setHskCluster] = useState<HskMajorCluster>('medicine_mbbs')

  const hskResult = useMemo(
    () =>
      getHskDualThreshold({
        degreeLevel: hskDegree,
        teachingLanguage: hskLanguage,
        majorCluster: hskCluster,
      }),
    [hskDegree, hskLanguage, hskCluster],
  )

  const eligibilityToneClass =
    eligibilityResult.verdict === 'eligible_strong'
      ? styles.resultPanelJade
      : eligibilityResult.verdict === 'eligible_conditional'
        ? styles.resultPanelGold
        : styles.resultPanelVermilion

  const eligibilityBadgeTone =
    eligibilityResult.verdict === 'eligible_strong'
      ? 'jade'
      : eligibilityResult.verdict === 'eligible_conditional'
        ? 'gold'
        : 'vermilion'

  return (
    <div className={styles.suite}>
      <nav className={styles.quickNav} aria-label={copy.quickNavLabel}>
        {copy.navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={styles.quickNavLink}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Tool 1: 5-Question Eligibility Self-Checker */}
      <section
        id="eligibility-checker"
        className={styles.toolSection}
        data-testid="tool-eligibility-checker"
        aria-labelledby={`${id}-eligibility-heading`}
      >
        <Card accent="jade" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="jade">{copy.eligibility.badge}</Badge>
            <h2 id={`${id}-eligibility-heading`} className={styles.toolTitle}>
              {copy.eligibility.title}
            </h2>
            <p className={styles.toolSubtitle}>{copy.eligibility.subtitle}</p>
          </div>

          <div className={styles.controlsGrid}>
            <div className={styles.field}>
              <label htmlFor={`${id}-citizenship`}>{copy.eligibility.citizenshipLabel}</label>
              <select
                id={`${id}-citizenship`}
                value={citizenship}
                onChange={(e) => setCitizenship(e.target.value as EligibilityCitizenship)}
              >
                {Object.entries(copy.eligibility.citizenshipOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-highest-degree`}>{copy.eligibility.highestDegreeLabel}</label>
              <select
                id={`${id}-highest-degree`}
                value={highestDegree}
                onChange={(e) => setHighestDegree(e.target.value as EligibilityHighestDegree)}
              >
                {Object.entries(copy.eligibility.highestDegreeOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-target-degree`}>{copy.eligibility.targetDegreeLabel}</label>
              <select
                id={`${id}-target-degree`}
                value={targetDegree}
                onChange={(e) => setTargetDegree(e.target.value as EligibilityTargetDegree)}
              >
                {Object.entries(copy.eligibility.targetDegreeOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-language-prof`}>{copy.eligibility.languageLabel}</label>
              <select
                id={`${id}-language-prof`}
                value={languageProficiency}
                onChange={(e) => setLanguageProficiency(e.target.value as EligibilityLanguageProficiency)}
              >
                {Object.entries(copy.eligibility.languageOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-funding-track`}>{copy.eligibility.fundingLabel}</label>
              <select
                id={`${id}-funding-track`}
                value={fundingTrack}
                onChange={(e) => setFundingTrack(e.target.value as EligibilityFundingTrack)}
              >
                {Object.entries(copy.eligibility.fundingOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className={`${styles.resultPanel} ${eligibilityToneClass}`}
            role="region"
            aria-live="polite"
            data-testid="eligibility-result"
          >
            <div className={styles.resultHeader}>
              <h3 className={styles.resultTitle}>
                {copy.eligibility.verdicts[eligibilityResult.verdict].label}
              </h3>
              <Badge tone={eligibilityBadgeTone}>{eligibilityResult.verdict}</Badge>
            </div>
            <p className={styles.resultSummary}>
              {copy.eligibility.verdicts[eligibilityResult.verdict].summary}
            </p>

            <div className={styles.subGrid}>
              <div className={styles.subBox}>
                <h4>{copy.eligibility.routesHeading}</h4>
                <ul className={styles.bulletList}>
                  {eligibilityResult.recommendedRoutes.map((routeKey) => (
                    <li key={routeKey}>{copy.eligibility.routeLabels[routeKey] ?? routeKey}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.subBox}>
                <h4>{copy.eligibility.flagsHeading}</h4>
                {eligibilityResult.flags.length > 0 ? (
                  <ul className={styles.bulletList}>
                    {eligibilityResult.flags.map((flagKey) => (
                      <li key={flagKey}>{copy.eligibility.flagLabels[flagKey]}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{copy.eligibility.noFlagsLabel}</p>
                )}
              </div>
            </div>

            <div className={styles.actionsRow}>
              <LinkButton href={matchHref} variant="primary" size="medium">
                {copy.eligibility.matchCta} →
              </LinkButton>
              <span data-native-checkout-hide="true">
                <LinkButton href={`/${locale}/pricing`} variant="ghost" size="small">
                  {copy.shared.certaintyLink}
                </LinkButton>
              </span>
            </div>
          </div>
        </Card>
      </section>

      {/* Tool 2: CSC Type A vs Type B & Agency Number Helper */}
      <section
        id="agency-type-ab"
        className={styles.toolSection}
        data-testid="tool-agency-type-ab"
        aria-labelledby={`${id}-agency-heading`}
      >
        <Card accent="vermilion" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="vermilion">{copy.agency.badge}</Badge>
            <h2 id={`${id}-agency-heading`} className={styles.toolTitle}>
              {copy.agency.title}
            </h2>
            <p className={styles.toolSubtitle}>{copy.agency.subtitle}</p>
          </div>

          <div className={styles.controlsGrid}>
            <div className={styles.field}>
              <label htmlFor={`${id}-track-choice`}>{copy.agency.trackChoiceLabel}</label>
              <select
                id={`${id}-track-choice`}
                value={trackChoice}
                onChange={(e) => setTrackChoice(e.target.value as AgencyTrackChoice)}
              >
                {Object.entries(copy.agency.trackChoiceOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-agency-degree`}>{copy.agency.degreeLevelLabel}</label>
              <select
                id={`${id}-agency-degree`}
                value={agencyDegreeLevel}
                onChange={(e) => setAgencyDegreeLevel(e.target.value as AgencyDegreeLevel)}
              >
                {Object.entries(copy.agency.degreeLevelOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-agency-country`}>{copy.agency.countryLabel}</label>
              <select
                id={`${id}-agency-country`}
                value={countryOrRegion}
                onChange={(e) => setCountryOrRegion(e.target.value as AgencyCountryOrRegion)}
              >
                {Object.entries(copy.agency.countryOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-uni-query`}>{copy.agency.universitySearchLabel}</label>
              <input
                id={`${id}-uni-query`}
                type="search"
                placeholder={copy.agency.universitySearchPlaceholder}
                value={universityQuery}
                onChange={(e) => setUniversityQuery(e.target.value)}
              />
            </div>
          </div>

          <div
            className={`${styles.resultPanel} ${
              agencyResult.recommendedTrack === 'parallel_warning'
                ? styles.resultPanelVermilion
                : styles.resultPanelJade
            }`}
            role="region"
            aria-live="polite"
            data-testid="agency-result"
          >
            <div className={styles.resultHeader}>
              <h3 className={styles.resultTitle}>
                {copy.agency.trackTitles[agencyResult.recommendedTrack]}
              </h3>
              <Badge
                tone={agencyResult.recommendedTrack === 'parallel_warning' ? 'vermilion' : 'jade'}
              >
                {agencyResult.recommendedTrack}
              </Badge>
            </div>

            <div className={styles.subGrid}>
              <div className={styles.subBox}>
                <h4>{copy.agency.capRuleHeading}</h4>
                <p>
                  {agencyResult.recommendedTrack === 'type_a'
                    ? copy.agency.capRuleLabels.typeA
                    : copy.agency.capRuleLabels.typeB}
                </p>
              </div>

              <div className={styles.subBox}>
                <h4>{copy.agency.agencySourceHeading}</h4>
                <p>
                  {agencyResult.recommendedTrack === 'type_a'
                    ? copy.agency.agencySourceLabels.typeA
                    : copy.agency.agencySourceLabels.typeB}
                </p>
              </div>
            </div>

            <div className={styles.subBox}>
              <h4>{copy.agency.countryHintHeading}</h4>
              <p>{copy.agency.countryHints[agencyResult.countryDispatchHintKey]}</p>
            </div>

            <div className={styles.caveatNotice}>{copy.agency.caveatNotice}</div>

            <div className={styles.tableSection}>
              <h4 style={{ margin: '0 0 0.6rem', fontSize: '0.9rem' }}>{copy.agency.tableHeading}</h4>
              {agencyResult.matchedUniversities.length > 0 ? (
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {copy.agency.tableColumns.map((col) => (
                          <th key={col} scope="col">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {agencyResult.matchedUniversities.map((uni) => (
                        <tr key={uni.slug}>
                          <th scope="row">
                            {uni.name}
                            {uni.zhName ? ` (${uni.zhName})` : ''}
                          </th>
                          <td>
                            {uni.referenceAgencyCode ? (
                              <span className={styles.codePill}>{uni.referenceAgencyCode}</span>
                            ) : (
                              <span>{copy.agency.codeNotListed}</span>
                            )}
                          </td>
                          <td>
                            <a
                              href={uni.admissionsUrl || uni.officialUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {copy.shared.officialPortalLink} ↗
                            </a>
                          </td>
                          <td>
                            <Link href={uni.atlasHref}>{copy.shared.atlasProfileLink} →</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={styles.resultSummary}>{copy.agency.noUniversitiesMatch}</p>
              )}
            </div>

            <div className={styles.actionsRow}>
              <LinkButton href={`/${locale}/collections/csc-2027-deadlines`} variant="secondary" size="small">
                {copy.shared.cscGuideLink} →
              </LinkButton>
            </div>
          </div>
        </Card>
      </section>

      {/* Tool 3: CSCA Subject Mapping Lookup */}
      <section
        id="csca-mapping"
        className={styles.toolSection}
        data-testid="tool-csca-mapping"
        aria-labelledby={`${id}-csca-heading`}
      >
        <Card accent="none" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="gold">{copy.csca.badge}</Badge>
            <h2 id={`${id}-csca-heading`} className={styles.toolTitle}>
              {copy.csca.title}
            </h2>
            <p className={styles.toolSubtitle}>{copy.csca.subtitle}</p>
          </div>

          <div className={styles.controlsGrid}>
            <div className={styles.field}>
              <label htmlFor={`${id}-csca-cluster`}>{copy.csca.majorClusterLabel}</label>
              <select
                id={`${id}-csca-cluster`}
                value={cscaCluster}
                onChange={(e) => setCscaCluster(e.target.value as CscaMajorCluster)}
              >
                {Object.entries(copy.csca.majorClusterOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-csca-lang`}>{copy.csca.teachingLanguageLabel}</label>
              <select
                id={`${id}-csca-lang`}
                value={cscaLanguage}
                onChange={(e) => setCscaLanguage(e.target.value as 'English' | 'Chinese')}
              >
                {Object.entries(copy.csca.teachingLanguageOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-csca-funding`}>{copy.csca.fundingTrackLabel}</label>
              <select
                id={`${id}-csca-funding`}
                value={cscaFunding}
                onChange={(e) =>
                  setCscaFunding(e.target.value as 'csc_undergrad' | 'self_funded_undergrad')
                }
              >
                {Object.entries(copy.csca.fundingTrackOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className={`${styles.resultPanel} ${
              cscaResult.cscaRequired === true ? styles.resultPanelJade : styles.resultPanelGold
            }`}
            role="region"
            aria-live="polite"
            data-testid="csca-result"
          >
            <div className={styles.resultHeader}>
              <h3 className={styles.resultTitle}>{copy.csca.requirementHeading}</h3>
              <Badge tone={cscaResult.cscaRequired === true ? 'jade' : 'gold'}>
                {cscaResult.cscaRequired === true
                  ? copy.csca.requirementRequired
                  : copy.csca.requirementCheckUni}
              </Badge>
            </div>

            <div className={styles.subGrid}>
              <div className={styles.subBox}>
                <h4>{copy.csca.mandatoryHeading}</h4>
                <ul className={styles.bulletList}>
                  {cscaResult.mandatorySubjects.map((subj) => (
                    <li key={subj}>{copy.csca.subjectLabels[subj] ?? subj}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.subBox}>
                <h4>{copy.csca.electiveHeading}</h4>
                <ul className={styles.bulletList}>
                  {cscaResult.electiveOrTrackSubjects.map((subj) => (
                    <li key={subj}>{copy.csca.subjectLabels[subj] ?? subj}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.subGrid}>
              <div className={styles.subBox}>
                <h4>{copy.csca.languageRuleHeading}</h4>
                <p>
                  {cscaLanguage === 'English'
                    ? copy.csca.englishRuleText
                    : copy.csca.chineseRuleText}
                </p>
              </div>

              <div className={styles.subBox}>
                <h4>{copy.csca.reminderHeading}</h4>
                <p>
                  {cscaFunding === 'csc_undergrad'
                    ? copy.csca.cscReminderText
                    : copy.csca.selfFundedReminderText}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Tool 4: HSK Admission vs Graduation Dual-Threshold Lookup */}
      <section
        id="hsk-thresholds"
        className={styles.toolSection}
        data-testid="tool-hsk-thresholds"
        aria-labelledby={`${id}-hsk-heading`}
      >
        <Card accent="jade" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="jade">{copy.hsk.badge}</Badge>
            <h2 id={`${id}-hsk-heading`} className={styles.toolTitle}>
              {copy.hsk.title}
            </h2>
            <p className={styles.toolSubtitle}>{copy.hsk.subtitle}</p>
          </div>

          <div className={styles.controlsGrid}>
            <div className={styles.field}>
              <label htmlFor={`${id}-hsk-degree`}>{copy.hsk.degreeLevelLabel}</label>
              <select
                id={`${id}-hsk-degree`}
                value={hskDegree}
                onChange={(e) => setHskDegree(e.target.value as HskDegreeLevel)}
              >
                {Object.entries(copy.hsk.degreeLevelOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-hsk-lang`}>{copy.hsk.teachingLanguageLabel}</label>
              <select
                id={`${id}-hsk-lang`}
                value={hskLanguage}
                onChange={(e) => setHskLanguage(e.target.value as HskTeachingLanguage)}
              >
                {Object.entries(copy.hsk.teachingLanguageOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-hsk-cluster`}>{copy.hsk.majorClusterLabel}</label>
              <select
                id={`${id}-hsk-cluster`}
                value={hskCluster}
                onChange={(e) => setHskCluster(e.target.value as HskMajorCluster)}
              >
                {Object.entries(copy.hsk.majorClusterOptions).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className={`${styles.resultPanel} ${styles.resultPanelJade}`}
            role="region"
            aria-live="polite"
            data-testid="hsk-result"
          >
            <div className={styles.subGrid}>
              <div className={styles.subBox}>
                <h4>{copy.hsk.admissionHeading}</h4>
                <div className={styles.thresholdValue}>
                  {hskResult.admissionThreshold.level === 0
                    ? copy.hsk.exemptLabel
                    : `${copy.hsk.levelPrefix} ${hskResult.admissionThreshold.level}${
                        hskResult.admissionThreshold.minScore !== null
                          ? ` (${copy.hsk.minScorePrefix}: ${hskResult.admissionThreshold.minScore})`
                          : ''
                      }`}
                </div>
                <p>{copy.hsk.notes[hskResult.admissionThreshold.noteKey]}</p>
              </div>

              <div className={styles.subBox}>
                <h4>{copy.hsk.graduationHeading}</h4>
                <div className={styles.thresholdValue}>
                  {`${copy.hsk.levelPrefix} ${hskResult.graduationThreshold.level}`}
                </div>
                <p>{copy.hsk.notes[hskResult.graduationThreshold.noteKey]}</p>
              </div>
            </div>

            <div className={styles.caveatNotice}>{copy.hsk.warnings[hskResult.warningKey]}</div>
          </div>
        </Card>
      </section>
    </div>
  )
}
