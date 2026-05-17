import { Box, Flex, Text, Heading } from '@radix-ui/themes';
import { withAuth } from '@workos-inc/authkit-nextjs';
import { redirect } from 'next/navigation';
import { DashboardContainer } from '../components/layout/dashboard-container';

export default async function DashboardPage() {
  const session = await withAuth({ ensureSignedIn: true });

  // This view is restricted to admins
  if (session.role !== 'admin') {
    return redirect('/product');
  }

  return (
    <Flex direction="column" gap="3" width="100%">
      <Box>
        <Heading>Dashboard</Heading>
      </Box>
      <DashboardContainer>
        <Text>Use this area to build your dashboard.</Text>
        <Flex gap="3" mt="4" wrap="wrap">
          <Box p="4" flexGrow="1" minWidth="220px">
            <Text size="2" color="gray">
              Seat usage
            </Text>
            <Heading size="5" mt="1">
              8 of 10 seats used
            </Heading>
            <Text as="p" color="gray" mt="1">
              Invite two more teammates before upgrading.
            </Text>
          </Box>
          <Box p="4" flexGrow="1" minWidth="220px">
            <Text size="2" color="gray">
              Security posture
            </Text>
            <Heading size="5" mt="1">
              SSO enforcement ready
            </Heading>
            <Text as="p" color="gray" mt="1">
              Admins can require SSO for every workspace member.
            </Text>
          </Box>
        </Flex>
      </DashboardContainer>
    </Flex>
  );
}
