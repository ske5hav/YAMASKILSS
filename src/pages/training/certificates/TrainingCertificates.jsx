import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Search,
  Eye,
  Download,
  Printer,
  ArrowLeft,
  FileBadge,
  Users,
  CalendarDays,
  SearchX
} from 'lucide-react';

import useMyStore from '../../../hooks/useMyStore';
import './Certificate.css';

export default function TrainingCertificates() {
  const navigate = useNavigate();

  const {
    certificates = []
  } = useMyStore();

  const [search, setSearch] = useState('');

  // Search certificates
  const filteredCertificates = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return certificates;

    return certificates.filter((certificate) => {
      return (
        certificate.certificateId?.toLowerCase().includes(value) ||
        certificate.employeeName?.toLowerCase().includes(value) ||
        certificate.employeeId?.toString().toLowerCase().includes(value) ||
        certificate.department?.toLowerCase().includes(value) ||
        certificate.operationName?.toLowerCase().includes(value) ||
        certificate.trainerName?.toLowerCase().includes(value)
      );
    });
  }, [certificates, search]);

  // Dashboard counts
  const totalCertificates = certificates.length;

  const currentYearCertificates = certificates.filter((certificate) => {
    const issueYear = new Date(certificate.issueDate).getFullYear();
    return issueYear === new Date().getFullYear();
  }).length;

  const uniqueEmployees = new Set(
    certificates.map((certificate) => certificate.employeeId)
  ).size;

  const openCertificate = (certificate) => {
    navigate(`/training/certificates/${certificate.id}`);
  };

  const formatDate = (date) => {
    if (!date) return '-';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '-';

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="certificates-page">

      {/* PAGE HEADER */}
      <div className="certificates-header">

        <div className="certificates-header-left">
          <button
            className="certificates-back-btn"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <div className="certificates-eyebrow">
              TRAINING MANAGEMENT
            </div>

            <h1>Training Certificates</h1>

            <p>
              Manage, view and download employee training certificates.
            </p>
          </div>
        </div>

        <div className="certificates-header-icon">
          <Award size={30} />
        </div>

      </div>

      {/* STATISTICS */}
      <div className="certificates-stats">

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon red">
            <FileBadge size={21} />
          </div>

          <div>
            <span>Total Certificates</span>
            <h2>{totalCertificates}</h2>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon green">
            <CalendarDays size={21} />
          </div>

          <div>
            <span>Issued This Year</span>
            <h2>{currentYearCertificates}</h2>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon dark">
            <Users size={21} />
          </div>

          <div>
            <span>Certified Employees</span>
            <h2>{uniqueEmployees}</h2>
          </div>
        </div>

      </div>

      {/* CERTIFICATE LIST */}
      <div className="certificates-content">

        <div className="certificates-content-header">
          <div>
            <h2>Issued Certificates</h2>
            <p>
              {filteredCertificates.length} certificate(s) found
            </p>
          </div>

          <div className="certificates-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search employee, certificate ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button onClick={() => setSearch('')}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* TABLE */}
        {filteredCertificates.length > 0 ? (

          <div className="certificates-table-wrapper">
            <table className="certificates-table">

              <thead>
                <tr>
                  <th>Certificate ID</th>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Operation</th>
                  <th>Trainer</th>
                  <th>Issue Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCertificates.map((certificate) => (

                  <tr key={certificate.id}>

                    <td>
                      <span className="certificate-id">
                        {certificate.certificateId}
                      </span>
                    </td>

                    <td>
                      <div className="certificate-employee">
                        <div className="certificate-avatar">
                          {certificate.employeeName?.charAt(0)?.toUpperCase() || 'E'}
                        </div>

                        <div>
                          <strong>
                            {certificate.employeeName || 'Unknown Employee'}
                          </strong>

                          <small>
                            ID: {certificate.employeeId || '-'}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {certificate.department || '-'}
                    </td>

                    <td>
                      {certificate.operationName || '-'}
                    </td>

                    <td>
                      {certificate.trainerName || '-'}
                    </td>

                    <td>
                      {formatDate(certificate.issueDate)}
                    </td>

                    <td>
                      <span className="certificate-status">
                        <span></span>
                        {certificate.status || 'Issued'}
                      </span>
                    </td>

                    <td>
                      <div className="certificate-actions">

                        <button
                          className="certificate-action-btn view"
                          title="View Certificate"
                          onClick={() => openCertificate(certificate)}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="certificate-action-btn download"
                          title="Open Certificate to Download"
                          onClick={() => openCertificate(certificate)}
                        >
                          <Download size={16} />
                        </button>

                        <button
                          className="certificate-action-btn print"
                          title="Open Certificate to Print"
                          onClick={() => openCertificate(certificate)}
                        >
                          <Printer size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        ) : (

          <div className="certificates-empty">

            <div className="certificates-empty-icon">
              {search ? <SearchX size={34} /> : <Award size={38} />}
            </div>

            <h3>
              {search ? 'No Matching Certificates' : 'No Certificates Issued Yet'}
            </h3>

            <p>
              {search
                ? 'Try another employee name, operation or certificate ID.'
                : 'Complete an employee training with 100% progress to generate a certificate.'}
            </p>

            {search ? (
              <button
                className="certificates-primary-btn"
                onClick={() => setSearch('')}
              >
                Clear Search
              </button>
            ) : (
              <button
                className="certificates-primary-btn"
                onClick={() => navigate('/training')}
              >
                Go to Training
              </button>
            )}

          </div>

        )}

      </div>

    </div>
  );
}