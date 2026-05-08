import { AppLayout, Button, Card, Input } from "../../components/ui";

/**
 * Login page
 *
 * **Page Description:**
 * Authentication entry point for returning bookstore users.
 *
 * **Access Control:** Public page
 *
 * **Features:**
 * - Email and password input
 * - Placeholder submit action
 */
export default function LoginPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
        <Card title="Welcome back" description="Use the seeded local account or your own test account.">
          <div className="space-y-3">
            <Input placeholder="Email" type="email" />
            <Input placeholder="Password" type="password" />
            <Button>Sign in</Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
