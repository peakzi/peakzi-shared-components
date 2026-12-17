// =============================================================================
// @peakzi/components — Public API
// =============================================================================
// Import styles ONCE in your app root:
//   import '@peakzi/components/styles'
//
// Then import components as needed:
//   import { Button, Card, Input } from '@peakzi/components'
// =============================================================================

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
export { Icon } from './components/Icon'
export type { IconProps, IconName } from './components/Icon'

// ---------------------------------------------------------------------------
// Inputs
// ---------------------------------------------------------------------------
export { Button } from './components/Button'
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button'

export { Field, Input, Textarea, Select } from './components/Input'
export type {
  FieldProps,
  InputProps,
  InputSize,
  TextareaProps,
  SelectProps,
} from './components/Input'

export { Checkbox, Radio } from './components/Checkbox'
export type { CheckboxProps, RadioProps, CheckboxLabelPosition } from './components/Checkbox'

export { Switch } from './components/Switch'
export type { SwitchProps } from './components/Switch'

export { Slider } from './components/Slider'
export type { SliderProps, SliderSize, SliderTextPosition } from './components/Slider'

export { Segmented } from './components/Segmented'
export type { SegmentedProps, SegmentedOption } from './components/Segmented'

// ---------------------------------------------------------------------------
// Surfaces
// ---------------------------------------------------------------------------
export { Card, CardTitle, CardBody, CardFooter, Stat } from './components/Card'
export type {
  CardProps,
  CardVariant,
  CardTone,
  CardTitleProps,
  CardBodyProps,
  CardFooterProps,
  StatProps,
  StatDelta,
} from './components/Card'

export { StatCard } from './components/StatCard'
export type { StatCardProps } from './components/StatCard'

export { Badge, Chip } from './components/Badge'
export type { BadgeProps, BadgeVariant, BadgeSize, ChipProps } from './components/Badge'

export { StatusPill } from './components/StatusPill'
export type { StatusPillProps, StatusPillStatus } from './components/StatusPill'

// ---------------------------------------------------------------------------
// App shell
// ---------------------------------------------------------------------------
export { PageHeader } from './components/PageHeader'
export type { PageHeaderProps } from './components/PageHeader'

export { SideNav, SideNavGroup, SideNavItem, SideNavCollapsible } from './components/SideNav'
export type {
  SideNavProps,
  SideNavGroupProps,
  SideNavItemProps,
  SideNavCollapsibleProps,
} from './components/SideNav'

export { TopBar } from './components/TopBar'
export type { TopBarProps } from './components/TopBar'

export { AppFooter } from './components/AppFooter'
export type {
  AppFooterProps,
  AppFooterPosition,
  AppFooterVersionPlacement,
} from './components/AppFooter'

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export { Tabs, TabList, Tab, TabPanel } from './components/Tabs'
export type {
  TabsProps,
  TabsVariant,
  TabListProps,
  TabProps,
  TabPanelProps,
} from './components/Tabs'

export { Navbar, NavBrand, NavLinks, NavLink, NavActions } from './components/Navbar'
export type {
  NavbarProps,
  NavBrandProps,
  NavLinksProps,
  NavLinkProps,
  NavActionsProps,
} from './components/Navbar'

export { BusinessSiteHeader } from './components/BusinessSiteHeader'
export type {
  BusinessSiteHeaderAction,
  BusinessSiteHeaderAppearance,
  BusinessSiteHeaderButtonRadius,
  BusinessSiteHeaderFont,
  BusinessSiteHeaderIconName,
  BusinessSiteHeaderLink,
  BusinessSiteHeaderLogo,
  BusinessSiteHeaderProps,
  BusinessSiteHeaderSubmenuLink,
} from './components/BusinessSiteHeader'

export { BusinessSiteFooter } from './components/BusinessSiteFooter'
export type {
  BusinessSiteFooterAppearance,
  BusinessSiteFooterColumn,
  BusinessSiteFooterLink,
  BusinessSiteFooterLogo,
  BusinessSiteFooterPhone,
  BusinessSiteFooterSocialLink,
  BusinessSiteFooterProps,
} from './components/BusinessSiteFooter'

export { BusinessSiteHero } from './components/BusinessSiteHero'
export type {
  BusinessSiteHeroAction,
  BusinessSiteHeroAppearance,
  BusinessSiteHeroImage,
  BusinessSiteHeroProps,
  BusinessSiteHeroRating,
} from './components/BusinessSiteHero'

export { BusinessSiteServices } from './components/BusinessSiteServices'
export { BusinessSiteWhyChooseUs } from './components/BusinessSiteWhyChooseUs'
export type {
  BusinessSiteWhyChooseUsAppearance,
  BusinessSiteWhyChooseUsItem,
  BusinessSiteWhyChooseUsProps,
} from './components/BusinessSiteWhyChooseUs'
export { BusinessSiteLocations } from './components/BusinessSiteLocations'
export type {
  BusinessSiteLocation,
  BusinessSiteLocationLink,
  BusinessSiteLocationPhone,
  BusinessSiteLocationRating,
  BusinessSiteLocationsAppearance,
  BusinessSiteLocationsProps,
} from './components/BusinessSiteLocations'
export { BusinessSiteCta } from './components/BusinessSiteCta'
export { BusinessSiteContactForm } from './components/BusinessSiteContactForm'
export type {
  BusinessSiteContactFormAppearance,
  BusinessSiteContactFormAttachments,
  BusinessSiteContactFormAddressSearch,
  BusinessSiteContactFormAddressSuggestion,
  BusinessSiteContactFormContext,
  BusinessSiteContactFormErrors,
  BusinessSiteContactFormField,
  BusinessSiteContactFormFieldOptions,
  BusinessSiteContactFormFields,
  BusinessSiteContactFormPhoneValidation,
  BusinessSiteContactFormProps,
  BusinessSiteContactFormResult,
  BusinessSiteContactFormValues,
} from './components/BusinessSiteContactForm'
export { BusinessSiteContactDialog } from './components/BusinessSiteContactDialog'
export type { BusinessSiteContactDialogProps } from './components/BusinessSiteContactDialog'
export { BusinessSiteAbout } from './components/BusinessSiteAbout'
export type { BusinessSiteAboutAppearance, BusinessSiteAboutProps, BusinessSiteAboutSection, BusinessSiteAboutSectionId } from './components/BusinessSiteAbout'
export { BusinessSitePolicy } from './components/BusinessSitePolicy'
export type { BusinessSitePolicyAppearance, BusinessSitePolicyProps } from './components/BusinessSitePolicy'
export type { BusinessSiteCtaAction, BusinessSiteCtaAppearance, BusinessSiteCtaProps, BusinessSiteCtaVariant } from './components/BusinessSiteCta'
export { BusinessSiteServicesDirectory } from './components/BusinessSiteServicesDirectory'
export type { BusinessSiteServicesDirectoryProps } from './components/BusinessSiteServicesDirectory'
export { BusinessSiteServiceDetail } from './components/BusinessSiteServiceDetail'
export type {
  BusinessSiteServiceDetailProps,
  BusinessSiteServiceDetailAppearance,
  BusinessSiteServiceDetailReason,
  BusinessSiteServiceDetailSectionLink,
} from './components/BusinessSiteServiceDetail'
export { BusinessSiteServicePricing } from './components/BusinessSiteServicePricing'
export type {
  BusinessSiteServicePricingFactor,
  BusinessSiteServicePricingFairValue,
  BusinessSiteServicePricingProps,
  BusinessSiteServicePricingSentiment,
  BusinessSiteServicePricingTier,
} from './components/BusinessSiteServicePricing'
export type {
  BusinessSiteServiceGroup,
  BusinessSiteServiceImage,
  BusinessSiteServiceItem,
  BusinessSiteServicesAppearance,
  BusinessSiteServicesLink,
  BusinessSiteServicesProps,
  BusinessSiteServiceTier,
} from './components/BusinessSiteServices'

export { BusinessSiteAreas } from './components/BusinessSiteAreas'
export { BusinessSiteAreasDirectory } from './components/BusinessSiteAreasDirectory'
export type { BusinessSiteAreasDirectoryProps } from './components/BusinessSiteAreasDirectory'
export type {
  BusinessSiteArea,
  BusinessSiteAreasAppearance,
  BusinessSiteAreasProps,
} from './components/BusinessSiteAreas'

export { BusinessSiteFaq } from './components/BusinessSiteFaq'
export type {
  BusinessSiteFaqAction,
  BusinessSiteFaqAppearance,
  BusinessSiteFaqContact,
  BusinessSiteFaqItem,
  BusinessSiteFaqProps,
} from './components/BusinessSiteFaq'

export { BusinessSiteReviews } from './components/BusinessSiteReviews'
export type {
  BusinessSiteReview,
  BusinessSiteReviewsAppearance,
  BusinessSiteReviewsCompactHeader,
  BusinessSiteReviewsProps,
  BusinessSiteReviewsSummary,
} from './components/BusinessSiteReviews'

export { BusinessSiteContentList } from './components/BusinessSiteContentList'
export type {
  BusinessSiteContentListAppearance,
  BusinessSiteContentListItem,
  BusinessSiteContentListLink,
  BusinessSiteContentListProps,
} from './components/BusinessSiteContentList'
export { BusinessSiteContentFilterNav } from './components/BusinessSiteContentFilterNav'
export type {
  BusinessSiteContentFilterNavAppearance,
  BusinessSiteContentFilterNavProps,
  BusinessSiteContentFilterNavTrade,
} from './components/BusinessSiteContentFilterNav'
export { BusinessSiteOffers } from './components/BusinessSiteOffers'
export type {
  BusinessSiteOffer,
  BusinessSiteOffersAppearance,
  BusinessSiteOffersProps,
} from './components/BusinessSiteOffers'

export { BusinessSiteProjectGallery } from './components/BusinessSiteProjectGallery'
export type {
  BusinessSiteProjectImage,
  BusinessSiteProjectGalleryAppearance,
  BusinessSiteProjectGalleryProps,
} from './components/BusinessSiteProjectGallery'

export { BusinessSiteBlogs } from './components/BusinessSiteBlogs'
export { BusinessSiteValueShowcase } from './components/BusinessSiteValueShowcase'
export type {
  BusinessSiteValueShowcaseAppearance,
  BusinessSiteValueShowcaseHighlight,
  BusinessSiteValueShowcaseItem,
  BusinessSiteValueShowcaseProps,
  BusinessSiteValueShowcaseSeal,
} from './components/BusinessSiteValueShowcase'
export type {
  BusinessSiteBlog,
  BusinessSiteBlogImage,
  BusinessSiteBlogsAppearance,
  BusinessSiteBlogsProps,
} from './components/BusinessSiteBlogs'

export { Breadcrumbs, Pagination } from './components/Breadcrumbs'
export type { BreadcrumbsProps, BreadcrumbItem, PaginationProps } from './components/Breadcrumbs'

export { Stepper, StepperItem } from './components/Stepper'
export type { StepperProps, StepperItemProps, StepperStatus } from './components/Stepper'

// ---------------------------------------------------------------------------
// Feedback
// ---------------------------------------------------------------------------
export { Alert } from './components/Alert'
export type { AlertProps, AlertVariant } from './components/Alert'

export { Banner } from './components/Banner'
export type { BannerProps, BannerVariant, BannerSize, BannerPosition } from './components/Banner'

export { Progress, Ring, Spinner, Skeleton } from './components/Progress'
export type {
  ProgressProps,
  ProgressVariant,
  ProgressSize,
  RingProps,
  SpinnerProps,
  SpinnerSize,
  SpinnerVariant,
  SkeletonProps,
  SkeletonVariant,
} from './components/Progress'

export { EmptyState } from './components/EmptyState'
export type { EmptyStateProps } from './components/EmptyState'

// ---------------------------------------------------------------------------
// Overlays
// ---------------------------------------------------------------------------
export { Modal } from './components/Modal'
export type { ModalProps, ModalSize } from './components/Modal'

export {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
} from './components/Dropdown'
export type {
  DropdownProps,
  DropdownTriggerProps,
  DropdownMenuProps,
  DropdownAlign,
  DropdownItemProps,
  DropdownLabelProps,
} from './components/Dropdown'

export { Tooltip } from './components/Tooltip'
export type { TooltipProps } from './components/Tooltip'

// ---------------------------------------------------------------------------
// Data display
// ---------------------------------------------------------------------------
export { Table, Thead, Tbody, Tr, Th, Td } from './components/Table'
export type { TableProps, ThProps, TdProps, SortDirection } from './components/Table'

export { Avatar, AvatarStack } from './components/Avatar'
export type {
  AvatarProps,
  AvatarSize,
  AvatarVariant,
  AvatarStatus,
  AvatarStackProps,
} from './components/Avatar'

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './components/Accordion'
export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './components/Accordion'

export { CopyField } from './components/CopyField'
export type { CopyFieldProps } from './components/CopyField'

export { CodeSnippet } from './components/CodeSnippet'
export type { CodeSnippetProps } from './components/CodeSnippet'

export { EditableField } from './components/EditableField'
export type { EditableFieldProps } from './components/EditableField'

export { DefList, DefRow } from './components/DefList'
export type { DefListProps, DefRowProps } from './components/DefList'

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
export { Section, SectionHeader } from './components/Section'
export type { SectionProps, SectionHeaderProps } from './components/Section'

export { Grid } from './components/Grid'
export type { GridProps, GridGap } from './components/Grid'

export { Stack } from './components/Stack'
export type { StackProps, StackGap } from './components/Stack'

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
export { PeakziLogo } from './components/PeakziLogo'
export type { PeakziLogoProps, LogoVariant, LogoSize } from './components/PeakziLogo'

// ---------------------------------------------------------------------------
// Charts & Maps — intentionally NOT exported from the root entry.
// ---------------------------------------------------------------------------
// They depend on the optional peers highcharts/highcharts-react-official and
// leaflet/react-leaflet. Re-exporting them here would make every root import
// require those packages and eagerly run the shared Highcharts setup, even in
// apps that never render a chart. Import them from their subpaths instead:
//   import { ColumnChart } from '@peakzi/components/ColumnChart'
//   import { GeoMap, MapMarker } from '@peakzi/components/GeoMap'
// Available subpaths: ColumnChart, TimeSeriesChart, PieChart, TreeMapChart,
// GaugeChart, PyramidChart, RadialGauge, GeoMap.

export type { BusinessSiteHeadingLevel, BusinessSiteHeadingTag } from './utils/headingLevel'

export { BusinessSitePhotoCarousel } from './components/BusinessSitePhotoCarousel'
export type { BusinessSitePhotoCarouselProps, BusinessSitePhotoCarouselImage } from './components/BusinessSitePhotoCarousel'
