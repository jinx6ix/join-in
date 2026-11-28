import type { CollectionSlug, GlobalSlug, Payload, PayloadRequest, File } from 'payload'
import mongoose from 'mongoose'

import { contactForm as contactFormData } from './contact-form'
import { contact as contactPageData } from './contact-page'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { post1 } from './post-1'
import { post2 } from './post-2'
import { post3 } from './post-3'
import { seedDestinationsAndTours, withRetry } from './tours'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'forms',
  'form-submissions',
  'search',
]

const globals: GlobalSlug[] = ['header', 'footer']

const categories = ['Technology', 'News', 'Finance', 'Design', 'Software', 'Engineering']

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  // we need to clear the media directory before seeding
  // as well as the collections and globals
  // this is because while `yarn seed` drops the database
  // the custom `/api/seed` endpoint does not
  payload.logger.info(`— Clearing collections and globals...`)

  // clear the database
  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {
          navItems: [],
        } as any,
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  await Promise.all(
    collections.map((collection) => payload.db.deleteMany({ collection, req, where: {} })),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection].config.versions))
      .map((collection) => payload.db.deleteVersions({ collection, req, where: {} })),
  )

  payload.logger.info(`— Seeding demo author and user...`)

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        equals: 'demo-author@example.com',
      },
    },
  })

  payload.logger.info(`— Seeding media...`)

  const demoAuthor = await payload.create({
    collection: 'users',
    data: {
      name: 'Demo Author',
      email: 'demo-author@example.com',
      password: 'password',
    },
    draft: true,
  })

  // Create media records directly via mongoose (avoids Payload upload pipeline + MongoDB transactions)
  // No hardcoded IDs — each record gets a real MongoDB ObjectId
  const mongoMedia = mongoose.connection.collection('media')
  const now = new Date().toISOString()
  const createMedia = async (data: Record<string, any>): Promise<any> => {
    const result = await mongoMedia.insertOne({
      ...data,
      filename: data.filename || 'seed-image.png',
      url: data.url || '/media/seed-image.png',
      thumbnailUrl: data.thumbnailUrl || '/media/seed-image.png',
      filesize: data.filesize || 0,
      mimetype: data.mimetype || 'image/png',
      width: data.width || 600,
      height: data.height || 400,
      focalPoint: { x: 50, y: 50 },
      updatedAt: now,
      createdAt: now,
      _id: new mongoose.Types.ObjectId(),
    })
    return { id: result.insertedId.toString(), ...data, updatedAt: now, createdAt: now }
  }

  const image1Doc = await createMedia(image1)
  const image2Doc = await createMedia(image2)
  const image3Doc = await createMedia(image2)
  const imageHomeDoc = await createMedia(imageHero1)
  const maasaiMaraMediaDoc = await createMedia({ ...image1, alt: 'Maasai Mara National Reserve, Kenya' })
  const amboseliMediaDoc = await createMedia({ ...image2, alt: 'Amboseli National Park with Mount Kilimanjaro' })
  const lakeNakuruMediaDoc = await createMedia({ ...image1, alt: 'Lake Nakuru National Park flamingos' })
  const tsavoMediaDoc = await createMedia({ ...image2, alt: 'Tsavo East National Park' })
  const samburuMediaDoc = await createMedia({ ...image1, alt: 'Samburu National Reserve' })
  const lakeNaivashaMediaDoc = await createMedia({ ...image2, alt: 'Lake Naivasha, Kenya' })
  const kenyaBudgetMediaDoc = await createMedia({ ...image1, alt: 'Kenya Budget Safari group in safari vehicle' })
  const masaiMaraJoinMediaDoc = await createMedia({ ...image2, alt: 'Masai Mara Join Tour safari vehicle' })
  const amboseliBudgetMediaDoc = await createMedia({ ...image1, alt: 'Amboseli Budget Tour elephant herd' })
  const lakeNakuruJoinMediaDoc = await createMedia({ ...image2, alt: 'Lake Nakuru Join Tour flamingos' })
  const maasaiMaraBudgetMediaDoc = await createMedia({ ...image1, alt: 'Maasai Mara Budget Tour camping' })
  const tsavoBudgetMediaDoc = await createMedia({ ...image2, alt: 'Tsavo Budget Tour red elephants' })
  const samburuBudgetMediaDoc = await createMedia({ ...image1, alt: 'Samburu Budget Tour Grevy zebra' })

  // Create categories
  await Promise.all(
    categories.map((category) =>
      payload.create({
        collection: 'categories',
        data: {
          title: category,
          slug: category,
        },
      }),
    ),
  )

  payload.logger.info(`— Seeding destinations and tours...`)
  await seedDestinationsAndTours({
    payload,
    media: {
      hero1: imageHomeDoc,
      maasaiMara: maasaiMaraMediaDoc,
      amboseli: amboseliMediaDoc,
      lakeNakuru: lakeNakuruMediaDoc,
      tsavo: tsavoMediaDoc,
      samburu: samburuMediaDoc,
      lakeNaivasha: lakeNaivashaMediaDoc,
      kenyaBudget: kenyaBudgetMediaDoc,
      masaiMaraJoin: masaiMaraJoinMediaDoc,
      amboseliBudget: amboseliBudgetMediaDoc,
      lakeNakuruJoin: lakeNakuruJoinMediaDoc,
      maasaiMaraBudget: maasaiMaraBudgetMediaDoc,
      tsavoBudget: tsavoBudgetMediaDoc,
      samburuBudget: samburuBudgetMediaDoc,
    },
  })

  payload.logger.info(`— Seeding posts...`)

  // Do not create posts with `Promise.all` because we want the posts to be created in order
  // This way we can sort them by `createdAt` or `publishedAt` and they will be in the expected order
  const post1Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post1({ heroImage: image1Doc, blockImage: image2Doc, author: demoAuthor }),
  })

  const post2Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post2({ heroImage: image2Doc, blockImage: image3Doc, author: demoAuthor }),
  })

  const post3Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post3({ heroImage: image3Doc, blockImage: image1Doc, author: demoAuthor }),
  })

  // update each post with related posts
  await payload.update({
    id: post1Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post2Doc.id, post3Doc.id],
    },
  })
  await payload.update({
    id: post2Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post1Doc.id, post3Doc.id],
    },
  })
  await payload.update({
    id: post3Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post1Doc.id, post2Doc.id],
    },
  })

  payload.logger.info(`— Seeding contact form...`)

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData,
  })

  payload.logger.info(`— Seeding pages...`)

  const [_, contactPage] = await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      data: home({ heroImage: imageHomeDoc, metaImage: image2Doc }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: contactPageData({ contactForm: contactForm }),
    }),
  ])

  payload.logger.info(`— Seeding globals...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Posts',
              url: '/posts',
            },
          },
          {
            link: {
              type: 'reference',
              label: 'Contact',
              reference: {
                relationTo: 'pages',
                value: contactPage.id,
              },
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Source Code',
              newTab: true,
              url: 'https://github.com/payloadcms/payload/tree/3.x/templates/website',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Payload',
              newTab: true,
              url: 'https://payloadcms.com/',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}
