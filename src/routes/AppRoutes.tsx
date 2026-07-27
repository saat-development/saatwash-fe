import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Landing/Home";
import StaticPage from "../pages/StaticPage";

const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: "marketplace",
				element: (
					<StaticPage
						title="Marketplace"
						description="Browse washing products, accessories, and service options from SAAT Wash."
					/>
				),
			},
			{
				path: "about",
				element: (
					<StaticPage
						title="About Us"
						description="Learn more about the SAAT Wash team, mission, and industrial hygiene focus."
					/>
				),
			},
			{
				path: "contact",
				element: (
					<StaticPage
						title="Contact"
						description="Reach out to SAAT Wash for product questions, support, or partnership inquiries."
					/>
				),
			},
			{
				path: "privacy-policy",
				element: (
					<StaticPage
						title="Privacy Policy"
						description="Review how SAAT Wash handles customer information and platform data."
					/>
				),
			},
			{
				path: "terms-of-service",
				element: (
					<StaticPage
						title="Terms of Service"
						description="Read the rules and usage terms for the SAAT Wash website and services."
					/>
				),
			},
			{
				path: "sustainability",
				element: (
					<StaticPage
						title="Sustainability"
						description="Explore SAAT Wash initiatives focused on responsible operations and cleaner solutions."
					/>
				),
			},
		],
	},
]);

export default router;
