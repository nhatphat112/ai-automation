import { AppLayout, Button, Card, Input } from "../../components/ui";

/**
 * Registration page
 *
 * **Page Description:**
 * New account creation page for bookstore users.
 *
 * **Access Control:** Public page
 *
 * **Features:**
 * - Name, email, and password input
 * - Placeholder submit action
 */
export default function RegisterPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-md">
        <Card title="Create an account" description="Start the bookstore flow with a simple account foundation.">
          <div className="space-y-3">
            <Input placeholder="Full name" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Password" type="password" />
            <Button>Create account</Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
