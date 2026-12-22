
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  Download,
  Printer,
  Award,
  ShieldCheck
} from 'lucide-react';

import { jsPDF } from 'jspdf';

import useMyStore from '../../../hooks/useMyStore';
import './Certificate.css';

export default function CertificatePreview() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { certificates = [] } = useMyStore();

  const certificate = certificates.find(
    (item) =>
      String(item.id) === String(id) ||
      String(item.certificateId) === String(id)
  );

  // =========================================
  // FORMAT DATE
  // =========================================

  const formatDate = (date) => {
    if (!date) return '-';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '-';

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  // =========================================
  // DOWNLOAD CERTIFICATE PDF
  // Same content and layout as preview
  // =========================================

  const downloadCertificate = () => {
    if (!certificate) return;

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const W = 297;
    const H = 210;
    const CENTER = W / 2;

    const employeeName =
      certificate.employeeName || 'Employee Name';

    const employeeId =
      certificate.employeeId || '-';

    const operation =
      certificate.operationName || 'Training Programme';

    const department =
      certificate.department || '-';

    const trainer =
      certificate.trainerName || '-';

    const startDate =
      formatDate(certificate.startDate);

    const completedDate =
      formatDate(
        certificate.completionDate || certificate.endDate
      );

    const issueDate =
      formatDate(certificate.issueDate);

    const certificateId =
      certificate.certificateId || '-';

    // =====================================
    // BACKGROUND
    // =====================================

    pdf.setFillColor(255, 253, 247);
    pdf.rect(0, 0, W, H, 'F');

    // Outer red border
    pdf.setDrawColor(215, 25, 32);
    pdf.setLineWidth(1.1);
    pdf.rect(7, 7, W - 14, H - 14);

    // Inner gold border
    pdf.setDrawColor(199, 166, 90);
    pdf.setLineWidth(0.35);
    pdf.rect(11, 11, W - 22, H - 22);

    // Inner white space
    pdf.setDrawColor(215, 25, 32);
    pdf.setLineWidth(0.3);
    pdf.rect(15, 15, W - 30, H - 30);

    // =====================================
    // COMPANY BRAND
    // =====================================

    // Small award circle
    pdf.setDrawColor(199, 166, 90);
    pdf.setFillColor(255, 255, 255);
    pdf.circle(CENTER, 22, 5, 'FD');

    pdf.setTextColor(215, 25, 32);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);

    pdf.text('A', CENTER, 24.5, {
      align: 'center'
    });

    // Company name
    pdf.setTextColor(23, 23, 23);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(17);

    pdf.text('ARYAN APPARELS PVT. LTD.', CENTER, 34, {
      align: 'center'
    });

    // Department
    pdf.setTextColor(119, 119, 119);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);

    pdf.text(
      'TRAINING & SKILL DEVELOPMENT DEPARTMENT',
      CENTER,
      39,
      { align: 'center' }
    );

    // Gold divider
    pdf.setDrawColor(199, 166, 90);
    pdf.setLineWidth(0.5);

    pdf.line(65, 44, 112, 44);
    pdf.line(185, 44, 232, 44);

    pdf.setTextColor(199, 166, 90);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);

    pdf.text('★', CENTER, 45.5, {
      align: 'center'
    });

    // =====================================
    // CERTIFICATE TITLE
    // =====================================

    pdf.setTextColor(215, 25, 32);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);

    pdf.text('OFFICIAL RECOGNITION', CENTER, 53, {
      align: 'center'
    });

    pdf.setTextColor(25, 25, 25);
    pdf.setFont('times', 'bold');
    pdf.setFontSize(27);

    pdf.text('Certificate of Achievement', CENTER, 64, {
      align: 'center'
    });

    pdf.setTextColor(119, 119, 119);
    pdf.setFont('times', 'italic');
    pdf.setFontSize(10);

    pdf.text(
      'This certificate is proudly presented to',
      CENTER,
      71,
      { align: 'center' }
    );

    // =====================================
    // EMPLOYEE DETAILS
    // =====================================

    pdf.setTextColor(215, 25, 32);
    pdf.setFont('times', 'bold');
    pdf.setFontSize(25);

    const safeEmployeeName = pdf.splitTextToSize(
      employeeName,
      190
    );

    pdf.text(safeEmployeeName, CENTER, 84, {
      align: 'center',
      lineHeightFactor: 1.15
    });

    // Employee ID
    pdf.setTextColor(119, 119, 119);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);

    pdf.text(
      `Employee ID: ${employeeId}`,
      CENTER,
      91,
      { align: 'center' }
    );

    // =====================================
    // TRAINING DESCRIPTION
    // =====================================

    pdf.setTextColor(85, 85, 85);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);

    pdf.text(
      'For successfully completing the training programme in',
      CENTER,
      101,
      { align: 'center' }
    );

    // Operation
    pdf.setTextColor(32, 32, 32);
    pdf.setFont('times', 'bold');
    pdf.setFontSize(19);

    const safeOperation = pdf.splitTextToSize(
      operation,
      200
    );

    pdf.text(safeOperation, CENTER, 110, {
      align: 'center',
      lineHeightFactor: 1.1
    });

    pdf.setTextColor(85, 85, 85);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);

    pdf.text(
      'and demonstrating the required knowledge and practical skills.',
      CENTER,
      118,
      { align: 'center' }
    );

    // =====================================
    // TRAINING INFORMATION GRID
    // =====================================

    const drawDetail = (x, y, label, value) => {
      const boxWidth = 78;
      const boxHeight = 15;

      // Background
      pdf.setFillColor(250, 247, 239);
      pdf.rect(x, y, boxWidth, boxHeight, 'F');

      // Gold left border
      pdf.setDrawColor(199, 166, 90);
      pdf.setLineWidth(0.8);
      pdf.line(x, y, x, y + boxHeight);

      // Label
      pdf.setTextColor(136, 136, 136);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(6.5);

      pdf.text(label, x + 4, y + 5);

      // Value
      pdf.setTextColor(37, 37, 37);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);

      const safeValue = pdf.splitTextToSize(
        String(value),
        boxWidth - 8
      );

      pdf.text(safeValue.slice(0, 2), x + 4, y + 10, {
        lineHeightFactor: 1.1
      });
    };

    // First row
    drawDetail(66, 126, 'DEPARTMENT', department);
    drawDetail(153, 126, 'TRAINER', trainer);

    // Second row
    drawDetail(66, 143, 'TRAINING START', startDate);
    drawDetail(153, 143, 'TRAINING COMPLETED', completedDate);

    // =====================================
    // FOOTER SIGNATURE AREA
    // =====================================

    // Footer divider
    pdf.setDrawColor(199, 166, 90);
    pdf.setLineWidth(0.4);
    pdf.line(28, 164, 269, 164);

    // =====================================
    // LEFT: BHUVAN COO SIGNATURE
    // =====================================

    pdf.setTextColor(215, 25, 32);
    pdf.setFont('times', 'italic');
    pdf.setFontSize(21);

    pdf.text('Bhuvan', 72, 174, {
      align: 'center'
    });

    // Signature line
    pdf.setDrawColor(75, 75, 75);
    pdf.setLineWidth(0.3);
    pdf.line(48, 178, 96, 178);

    pdf.setTextColor(32, 32, 32);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);

    pdf.text(
      'Chief Operating Officer (COO)',
      72,
      184,
      { align: 'center' }
    );

    pdf.setTextColor(119, 119, 119);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);

    pdf.text(
      'ARYAN APPARELS PVT. LTD.',
      72,
      188,
      { align: 'center' }
    );

    // =====================================
    // CENTER: COMPANY STAMP
    // =====================================

    const stampX = CENTER;
    const stampY = 177;

    pdf.setDrawColor(215, 25, 32);
    pdf.setTextColor(215, 25, 32);
    pdf.setLineWidth(0.8);

    // Outer circle
    pdf.circle(stampX, stampY, 12);

    // Inner circle
    pdf.setLineWidth(0.35);
    pdf.circle(stampX, stampY, 10);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6);

    pdf.text('ARYAN APPARELS', stampX, 173, {
      align: 'center'
    });

    pdf.setFontSize(5.5);

    pdf.text('TRAINING DEPT.', stampX, 178, {
      align: 'center'
    });

    pdf.setFontSize(6);

    pdf.text('SAMPLE', stampX, 183, {
      align: 'center'
    });

    // =====================================
    // RIGHT: AUTHORIZED SIGNATORY
    // =====================================

    pdf.setDrawColor(75, 75, 75);
    pdf.setLineWidth(0.3);

    pdf.line(201, 178, 249, 178);

    pdf.setTextColor(32, 32, 32);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);

    pdf.text(
      'Authorized Signatory',
      225,
      184,
      { align: 'center' }
    );

    pdf.setTextColor(119, 119, 119);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);

    pdf.text(
      'ARYAN APPARELS PVT. LTD.',
      225,
      188,
      { align: 'center' }
    );

    // =====================================
    // BOTTOM CERTIFICATE INFORMATION
    // =====================================

    pdf.setDrawColor(217, 205, 175);
    pdf.setLineWidth(0.35);
    pdf.line(28, 193, 269, 193);

    pdf.setTextColor(100, 100, 100);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.5);

    pdf.text(
      `Certificate ID: ${certificateId}`,
      30,
      199
    );

    pdf.text(
      `Issue Date: ${issueDate}`,
      267,
      199,
      { align: 'right' }
    );

    // =====================================
    // SAVE PDF
    // =====================================

    const fileName = `${
      certificateId !== '-'
        ? certificateId
        : 'Training-Certificate'
    }.pdf`;

    pdf.save(fileName);
  };

  // =========================================
  // PRINT CERTIFICATE
  // =========================================

  const handlePrint = () => {
    window.print();
  };

  // =========================================
  // BACK TO TRAINING
  // =========================================

  const handleBackToTraining = () => {
    navigate('/training');
  };

  // =========================================
  // CERTIFICATE NOT FOUND
  // =========================================

  if (!certificate) {
    return (
      <div className="certificate-not-found">
        <Award size={45} />

        <h2>Certificate Not Found</h2>

        <p>
          The requested certificate does not exist.
        </p>

        <button
          type="button"
          className="certificates-primary-btn"
          onClick={handleBackToTraining}
        >
          <ArrowLeft size={17} />
          Back to Training
        </button>
      </div>
    );
  }

  return (
    <div className="certificate-preview-page">

      {/* ACTION HEADER */}

      <div className="certificate-preview-header no-print">

        <button
          type="button"
          className="certificates-back-btn"
          onClick={handleBackToTraining}
          aria-label="Back to Training"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="certificate-preview-heading">
          <h1>Certificate Preview</h1>
          <p>{certificate.certificateId}</p>
        </div>

        <div className="certificate-preview-actions">

          <button
            type="button"
            className="certificate-preview-btn secondary"
            onClick={handlePrint}
          >
            <Printer size={17} />
            Print
          </button>

          <button
            type="button"
            className="certificate-preview-btn primary"
            onClick={downloadCertificate}
          >
            <Download size={17} />
            Download PDF
          </button>

        </div>
      </div>

      {/* CERTIFICATE PRINT AREA */}

      <div className="certificate-print-area">

        <div className="certificate-paper">

          <div className="certificate-paper-inner">

            {/* COMPANY BRAND */}

            <div className="certificate-brand">

              <div className="certificate-brand-icon">
                <Award size={27} />
              </div>

              <h2>ARYAN APPARELS PVT. LTD.</h2>

              <p>
                TRAINING & SKILL DEVELOPMENT DEPARTMENT
              </p>

            </div>

            <div className="certificate-gold-divider">
              <span></span>
              <Award size={18} />
              <span></span>
            </div>

            {/* CERTIFICATE TITLE */}

            <div className="certificate-main-title">

              <span>OFFICIAL RECOGNITION</span>

              <h1>Certificate of Achievement</h1>

              <p>
                This certificate is proudly presented to
              </p>

            </div>

            {/* EMPLOYEE DETAILS */}

            <div className="certificate-recipient">

              <h2>
                {certificate.employeeName || 'Employee Name'}
              </h2>

              <p>
                Employee ID: {certificate.employeeId || '-'}
              </p>

            </div>

            {/* TRAINING DESCRIPTION */}

            <div className="certificate-description">

              <p>
                For successfully completing the training programme in
              </p>

              <h3>
                {certificate.operationName || 'Training Programme'}
              </h3>

              <p>
                and demonstrating the required knowledge and practical skills.
              </p>

            </div>

            {/* TRAINING DETAILS */}

            <div className="certificate-detail-grid">

              <div>
                <span>DEPARTMENT</span>
                <strong>
                  {certificate.department || '-'}
                </strong>
              </div>

              <div>
                <span>TRAINER</span>
                <strong>
                  {certificate.trainerName || '-'}
                </strong>
              </div>

              <div>
                <span>TRAINING START</span>
                <strong>
                  {formatDate(certificate.startDate)}
                </strong>
              </div>

              <div>
                <span>TRAINING COMPLETED</span>
                <strong>
                  {formatDate(
                    certificate.completionDate || certificate.endDate
                  )}
                </strong>
              </div>

            </div>

            {/* FOOTER */}

            <div className="certificate-footer">

              {/* BHUVAN COO */}

              <div className="certificate-signature">

                <div className="certificate-signature-mark">
                  Bhuvan
                </div>

                <div className="certificate-signature-line"></div>

                <strong>
                  Chief Operating Officer (COO)
                </strong>

                <span>
                  ARYAN APPARELS PVT. LTD.
                </span>

              </div>

              {/* COMPANY STAMP */}

              <div className="certificate-seal certificate-company-stamp">

                <div className="certificate-seal-inner">

                  <span className="stamp-company-name">
                    ARYAN APPARELS
                  </span>

                  <ShieldCheck size={23} />

                  <strong>
                    TRAINING DEPT.
                  </strong>

                  <span className="stamp-sample-text">
                    SAMPLE
                  </span>

                </div>

              </div>

              {/* AUTHORIZED SIGNATORY */}

              <div className="certificate-signature">

                <div className="certificate-signature-line"></div>

                <strong>
                  Authorized Signatory
                </strong>

                <span>
                  ARYAN APPARELS PVT. LTD.
                </span>

              </div>

            </div>

            {/* CERTIFICATE META */}

            <div className="certificate-bottom-meta">

              <span>
                Certificate ID: {certificate.certificateId || '-'}
              </span>

              <span>
                Issue Date: {formatDate(certificate.issueDate)}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* PREVIEW NOTE */}

      <div className="certificate-preview-note no-print">

        <ShieldCheck size={17} />

        Sample signature and stamp are for demo preview only.

      </div>

    </div>
  );
}
