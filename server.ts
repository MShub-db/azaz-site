import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  customerName: string;
  companyName: string;
  contactNumber: string;
  customerEmail?: string;
  productCategory: string;
  requiredTemperature: string;
  palletQuantity: string;
  storageDuration: string;
  additionalRequirements?: string;
}

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  submittedAt: string;
  recipientEmail: string;
}

const submittedEnquiries: StoredEnquiry[] = [];

function cleanText(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', facility: 'AZAZ Trading LLC' });
  });

  app.post('/api/enquiries', async (req, res) => {
    const body = req.body as Record<string, unknown>;

    const customerName = cleanText(body.customerName, 120);
    const companyName = cleanText(body.companyName, 160);
    const contactNumber = cleanText(body.contactNumber, 60);
    const customerEmail = cleanText(body.customerEmail, 160);
    const productCategory = cleanText(body.productCategory, 120);
    const requiredTemperature = cleanText(body.requiredTemperature, 80);
    const palletQuantity = cleanText(body.palletQuantity, 80);
    const storageDuration = cleanText(body.storageDuration, 100);
    const additionalRequirements = cleanText(body.additionalRequirements, 1000);

    if (
      !customerName ||
      !companyName ||
      !contactNumber ||
      !productCategory ||
      !requiredTemperature ||
      !palletQuantity ||
      !storageDuration
    ) {
      res.status(400).json({
        error: 'Please complete all required quotation fields before submitting.',
      });
      return;
    }

    if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      res.status(400).json({
        error: 'Please enter a valid email address or leave the optional email field blank.',
      });
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const referenceId = `AZAZ-${datePart}-${randomCode}`;

    const record: StoredEnquiry = {
      referenceId,
      submittedAt: new Date().toISOString(),
      recipientEmail: 'info@azazgroup.ae',
      customerName,
      companyName,
      contactNumber,
      customerEmail: customerEmail || undefined,
      productCategory,
      requiredTemperature,
      palletQuantity,
      storageDuration,
      additionalRequirements: additionalRequirements || undefined,
    };

    submittedEnquiries.unshift(record);
    if (submittedEnquiries.length > 100) {
      submittedEnquiries.pop();
    }

    res.status(201).json({
      success: true,
      referenceId,
      recipientEmail: 'info@azazgroup.ae',
      submittedAt: record.submittedAt,
      summary: {
        customerName,
        companyName,
        contactNumber,
        customerEmail: customerEmail || null,
        productCategory,
        requiredTemperature,
        palletQuantity,
        storageDuration,
        additionalRequirements: additionalRequirements || null,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`AZAZ Trading LLC server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
