#!/usr/bin/env bash
# Generates a TEST-ONLY EC P-256 chain that mimics Apple's App Store chain shape
# (root -> intermediate with OID 1.2.840.113635.100.6.2.1 -> leaf with 1.2.840.113635.100.6.11.1).
set -euo pipefail
export MSYS_NO_PATHCONV=1
cd "$(dirname "$0")"
cat > ext.cnf <<'EOF'
[req]
distinguished_name=dn
prompt=no
[dn]
CN=unused
[root]
basicConstraints=critical,CA:TRUE
keyUsage=critical,keyCertSign,cRLSign
subjectKeyIdentifier=hash
[inter]
basicConstraints=critical,CA:TRUE,pathlen:0
keyUsage=critical,keyCertSign,cRLSign
subjectKeyIdentifier=hash
authorityKeyIdentifier=keyid
1.2.840.113635.100.6.2.1=ASN1:NULL
[leaf]
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
subjectKeyIdentifier=hash
authorityKeyIdentifier=keyid
1.2.840.113635.100.6.11.1=ASN1:NULL
[leafnooid]
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
subjectKeyIdentifier=hash
authorityKeyIdentifier=keyid
EOF
for k in root inter leaf; do openssl ecparam -name prime256v1 -genkey -noout -out "$k.key"; done
openssl pkcs8 -topk8 -nocrypt -in leaf.key -out leaf.test-only.pk8
openssl req -new -x509 -config ext.cnf -key root.key -out root.crt -days 36500 -set_serial 1 \
  -subj "/CN=TEST ONLY App Store Root/O=ipa-quiz-site tests" -extensions root
openssl req -new -config ext.cnf -key inter.key -out inter.csr -subj "/CN=TEST ONLY App Store Intermediate/O=ipa-quiz-site tests"
openssl x509 -req -in inter.csr -CA root.crt -CAkey root.key -set_serial 2 -days 36000 -extfile ext.cnf -extensions inter -out inter.crt
openssl req -new -config ext.cnf -key leaf.key -out leaf.csr -subj "/CN=TEST ONLY App Store Leaf/O=ipa-quiz-site tests"
openssl x509 -req -in leaf.csr -CA inter.crt -CAkey inter.key -set_serial 3 -days 35000 -extfile ext.cnf -extensions leaf -out leaf.crt
openssl x509 -req -in leaf.csr -CA inter.crt -CAkey inter.key -set_serial 4 -days 35000 -extfile ext.cnf -extensions leafnooid -out leaf-no-oid.crt
openssl x509 -in leaf.crt -noout -text | grep -A1 "1.2.840.113635" || true
