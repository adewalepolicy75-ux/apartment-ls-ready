import PropertyListing from '../components/PropertyListing';

function ForSale() {
  return (
    <PropertyListing
      type="sale"
      eyebrow="For sale"
      title="Land and homes you can own outright or on a plan"
      subtitle="Every listing below has a registered survey and title documents ready for verification before you commit."
      heroImage="/images/forSale2.png"
    />
  );
}

export default ForSale;
